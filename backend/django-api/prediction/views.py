"""
Django REST views for brain tumor prediction API.
"""

import logging
import os
import requests
from django.core.files.base import ContentFile
from rest_framework import viewsets, status, filters
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django_filters.rest_framework import DjangoFilterBackend
from django.shortcuts import get_object_or_404

from .models import PredictionResult
from .serializers import PredictionResultSerializer, PredictionDetailSerializer

logger = logging.getLogger(__name__)

MODEL_SERVER_URL = os.environ.get("MODEL_SERVER_URL", "http://localhost:8080")


@api_view(["GET"])
def health_check(request):
    """Root-level health check endpoint."""
    return Response(
        {
            "status": "healthy",
            "message": "Brain Tumor Detection API is running",
            "database": "connected",
        }
    )


@api_view(["POST"])
def predict_image(request):
    """
    Predict brain tumor from uploaded image.
    Forwards image to Java model server for prediction.
    """
    image_file = request.FILES.get("image")

    if not image_file:
        return Response(
            {"error": "Image file is required"}, status=status.HTTP_400_BAD_REQUEST
        )

    try:
        # Read image and convert to base64 or send directly to model server
        # The model server expects image data as a float array
        # We'll convert the uploaded image to the expected format

        from PIL import Image
        import io
        import numpy as np

        # Open and resize image to the model's expected input size
        img = Image.open(image_file).convert("RGB")
        img = img.resize((128, 128))

        # Convert to normalized float array
        img_array = np.array(img).astype(np.float32) / 255.0

        # Convert from HWC (height, width, channels) to CHW (channels, height, width)
        # This is what the DL4J model expects
        img_array = np.transpose(img_array, (2, 0, 1))

        # Flatten to 1D array (3 * 128 * 128 = 49152 values)
        # Order: all R values, then all G values, then all B values
        image_data = img_array.flatten().tolist()

        # Send to model server
        model_response = requests.post(
            f"{MODEL_SERVER_URL}/api/v1/predict",
            json={"image": image_data, "filename": image_file.name},
            timeout=60,
        )

        if model_response.status_code != 200:
            logger.error(f"Model server error: {model_response.text}")
            return Response(
                {"error": "Model server failed to process image"},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        result = model_response.json()

        if not result.get("success"):
            return Response(
                {"error": result.get("message", "Prediction failed")},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        return Response(
            {
                "success": True,
                "prediction": result.get("prediction", []),
                "tumor_probability": result.get("tumor_probability", 0),
                "class_label": result.get("class_label", "INCONCLUSIVE"),
                "confidence": result.get("confidence", 0),
                "message": result.get("message", ""),
            }
        )

    except requests.exceptions.ConnectionError:
        logger.error("Cannot connect to model server")
        return Response(
            {"error": "Model server is not available"},
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        return Response(
            {"error": f"Prediction failed: {str(e)}"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )


class PredictionResultViewSet(viewsets.ModelViewSet):
    """ViewSet for managing prediction results."""

    queryset = PredictionResult.objects.all()
    serializer_class = PredictionResultSerializer
    parser_classes = (MultiPartParser, FormParser)

    filter_backends = [
        DjangoFilterBackend,
        filters.SearchFilter,
        filters.OrderingFilter,
    ]
    filterset_fields = ["result", "is_reviewed"]
    search_fields = ["filename", "notes"]
    ordering_fields = ["created_at", "confidence"]
    ordering = ["-created_at"]

    def get_serializer_class(self):
        """Return appropriate serializer based on action."""
        if self.action == "retrieve":
            return PredictionDetailSerializer
        return PredictionResultSerializer

    @action(
        detail=False, methods=["post"], parser_classes=(MultiPartParser, FormParser)
    )
    def save_prediction(self, request):
        """
        Save a prediction result.

        Expected POST data:
        - image: image file
        - filename: original filename
        - result: classification result
        - confidence: confidence score
        - tumor_probability: tumor probability
        - glioma_probability: class probability
        - meningioma_probability: class probability
        - pituitary_probability: class probability
        - no_tumor_probability: class probability
        - notes (optional): additional notes
        """
        try:
            image_file = request.FILES.get("image")
            filename = request.data.get("filename", "unknown")
            result = request.data.get("result", "INCONCLUSIVE")
            confidence = float(request.data.get("confidence", 0))
            tumor_probability = float(request.data.get("tumor_probability", 0))

            # Class probabilities
            glioma_prob = float(request.data.get("glioma_probability", 0))
            meningioma_prob = float(request.data.get("meningioma_probability", 0))
            pituitary_prob = float(request.data.get("pituitary_probability", 0))
            no_tumor_prob = float(request.data.get("no_tumor_probability", 0))

            notes = request.data.get("notes", "")

            # Validate required fields
            if not image_file:
                return Response(
                    {"error": "Image file is required"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            # Create prediction result
            prediction = PredictionResult.objects.create(
                image=image_file,
                filename=filename,
                result=result,
                confidence=confidence,
                tumor_probability=tumor_probability,
                glioma_probability=glioma_prob,
                meningioma_probability=meningioma_prob,
                pituitary_probability=pituitary_prob,
                no_tumor_probability=no_tumor_prob,
                notes=notes,
            )

            logger.info(f"Saved prediction {prediction.id}: {filename}")

            serializer = self.get_serializer(prediction)
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        except ValueError as e:
            logger.error(f"Validation error: {str(e)}")
            return Response(
                {"error": f"Invalid data format: {str(e)}"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        except Exception as e:
            logger.error(f"Error saving prediction: {str(e)}")
            return Response(
                {"error": f"Failed to save prediction: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=True, methods=["post"])
    def mark_reviewed(self, request, pk=None):
        """Mark a prediction as reviewed."""
        prediction = self.get_object()
        prediction.is_reviewed = True
        prediction.reviewed_by = request.data.get("reviewed_by", "API")
        prediction.review_notes = request.data.get("review_notes", "")
        prediction.save()

        logger.info(f"Marked prediction {prediction.id} as reviewed")

        serializer = self.get_serializer(prediction)
        return Response(serializer.data)

    @action(detail=False, methods=["get"])
    def statistics(self, request):
        """Get statistics about predictions."""
        total = PredictionResult.objects.count()
        tumor_detected = PredictionResult.objects.filter(
            result__in=["TUMOR_DETECTED", "GLIOMA", "MENINGIOMA", "PITUITARY"]
        ).count()
        no_tumor = PredictionResult.objects.filter(result="NO_TUMOR").count()
        reviewed = PredictionResult.objects.filter(is_reviewed=True).count()

        return Response(
            {
                "total_predictions": total,
                "tumor_detected": tumor_detected,
                "no_tumor": no_tumor,
                "reviewed": reviewed,
                "pending_review": total - reviewed,
                "tumor_percentage": (tumor_detected / total * 100) if total > 0 else 0,
            }
        )

    @action(detail=False, methods=["get"])
    def health(self, request):
        """Health check endpoint."""
        return Response(
            {
                "status": "healthy",
                "message": "Brain Tumor Detection API is running",
                "database": "connected",
            }
        )
