package com.braintumor.modelserver.controller;

import com.braintumor.modelserver.dto.PredictionRequest;
import com.braintumor.modelserver.dto.PredictionResponse;
import com.braintumor.modelserver.service.ModelLoaderService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for handling brain tumor prediction requests.
 * Provides endpoints for model predictions, health checks, and model information.
 */
@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
public class PredictionController {

    private static final Logger logger = LoggerFactory.getLogger(PredictionController.class);
    private static final String[] CLASS_NAMES = {"Glioma", "Meningioma", "No Tumor", "Pituitary"};
    private static final int NUM_CLASSES = 4;
    private static final int EXPECTED_IMAGE_SIZE = 128 * 128 * 3;

    @Autowired
    private ModelLoaderService modelLoaderService;

    /**
     * Health check endpoint to verify service and model status.
     */
    @GetMapping("/health")
    public ResponseEntity<?> health() {
        logger.info("Health check requested");
        boolean isModelLoaded = modelLoaderService.isModelLoaded();
        return ResponseEntity.ok(new HealthResponse(
            isModelLoaded,
            "Brain Tumor Detection Model Server",
            isModelLoaded ? "healthy" : "model-loading"
        ));
    }

    /**
     * Make prediction from image data.
     * Expected JSON body with 128x128x3 normalized image array.
     */
    @PostMapping("/predict")
    public ResponseEntity<?> predict(@RequestBody PredictionRequest request) {
        try {
            logger.info("Prediction request received for file: {}", request.getFilename());

            // Check if model is loaded
            if (!modelLoaderService.isModelLoaded()) {
                logger.error("Model not loaded - cannot process request");
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(new PredictionResponse(
                    false, null, 0, null, 0,
                    "Model not loaded. Please ensure model files are in place."
                ));
            }

            // Validate input
            if (request.getImageData() == null || request.getImageData().length == 0) {
                logger.warn("Empty image data provided");
                return ResponseEntity.badRequest().body(new PredictionResponse(
                    false, null, 0, null, 0,
                    "Image data is required"
                ));
            }

            // Validate image data size
            if (request.getImageData().length != EXPECTED_IMAGE_SIZE) {
                logger.warn("Invalid image size. Expected: {}, Got: {}", 
                    EXPECTED_IMAGE_SIZE, request.getImageData().length);
                return ResponseEntity.badRequest().body(new PredictionResponse(
                    false, null, 0, null, 0,
                    String.format("Invalid image size. Expected %d values", EXPECTED_IMAGE_SIZE)
                ));
            }

            // Run prediction
            logger.info("Running prediction with model...");
            double[] predictions = modelLoaderService.predict(request.getImageData());

            // Validate predictions
            if (predictions == null || predictions.length != NUM_CLASSES) {
                logger.error("Invalid prediction output from model");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new PredictionResponse(
                    false, null, 0, null, 0,
                    "Model produced invalid output"
                ));
            }

            // Find the class with highest probability
            int maxIndex = 0;
            double maxProb = predictions[0];
            for (int i = 1; i < NUM_CLASSES; i++) {
                if (predictions[i] > maxProb) {
                    maxProb = predictions[i];
                    maxIndex = i;
                }
            }

            // Calculate tumor probability (max of tumor classes: glioma, meningioma, pituitary)
            double tumorProbability = Math.max(
                Math.max(predictions[0], predictions[1]),
                predictions[3]
            );

            // Determine class label
            String classLabel = (maxIndex != 2) ? "TUMOR_DETECTED" : "NO_TUMOR";

            logger.info("Prediction successful - Class: {}, Confidence: {}, Result: {}",
                CLASS_NAMES[maxIndex], Math.round(maxProb * 100), classLabel);

            PredictionResponse response = new PredictionResponse(
                true,
                predictions,
                tumorProbability,
                classLabel,
                maxProb,
                "Prediction successful: " + CLASS_NAMES[maxIndex]
            );

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Prediction failed with error: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new PredictionResponse(
                false, null, 0, null, 0,
                "Prediction failed: " + e.getMessage()
            ));
        }
    }

    /**
     * Get model information and specifications.
     */
    @GetMapping("/info")
    public ResponseEntity<?> modelInfo() {
        logger.info("Model info requested");
        return ResponseEntity.ok(new ModelInfoResponse(
            "Brain Tumor Detection Model (DL4J CNN)",
            "Convolutional Neural Network trained on brain MRI images",
            "RGB image 128x128 pixels, normalized float values (0-1)",
            "4 classes: Glioma, Meningioma, No Tumor, Pituitary"
        ));
    }

    // ==================== Response Classes ====================

    static class HealthResponse {
        public boolean modelLoaded;
        public String serviceName;
        public String status;

        HealthResponse(boolean modelLoaded, String serviceName, String status) {
            this.modelLoaded = modelLoaded;
            this.serviceName = serviceName;
            this.status = status;
        }
    }

    static class ModelInfoResponse {
        public String name;
        public String description;
        public String inputSpec;
        public String outputSpec;

        ModelInfoResponse(String name, String description, String inputSpec, String outputSpec) {
            this.name = name;
            this.description = description;
            this.inputSpec = inputSpec;
            this.outputSpec = outputSpec;
        }
    }
}
