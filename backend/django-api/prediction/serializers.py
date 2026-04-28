"""
REST API serializers for brain tumor predictions.
"""

from rest_framework import serializers
from .models import PredictionResult


class PredictionResultSerializer(serializers.ModelSerializer):
    """Serializer for prediction results."""
    
    image_url = serializers.SerializerMethodField()
    class_probabilities = serializers.SerializerMethodField()
    
    class Meta:
        model = PredictionResult
        fields = [
            'id',
            'filename',
            'image',
            'image_url',
            'result',
            'confidence',
            'tumor_probability',
            'glioma_probability',
            'meningioma_probability',
            'pituitary_probability',
            'no_tumor_probability',
            'class_probabilities',
            'notes',
            'is_reviewed',
            'reviewed_by',
            'review_notes',
            'created_at',
            'updated_at',
        ]
        read_only_fields = [
            'id',
            'image_url',
            'class_probabilities',
            'created_at',
            'updated_at',
        ]
    
    def get_image_url(self, obj):
        """Get the full URL for the image."""
        return obj.get_image_url()
    
    def get_class_probabilities(self, obj):
        """Get class probabilities dictionary."""
        return obj.class_probabilities


class PredictionDetailSerializer(serializers.ModelSerializer):
    """Detailed serializer for single prediction view."""
    
    image_url = serializers.SerializerMethodField()
    class_probabilities = serializers.SerializerMethodField()
    
    class Meta:
        model = PredictionResult
        fields = '__all__'
    
    def get_image_url(self, obj):
        """Get the full URL for the image."""
        return obj.get_image_url()
    
    def get_class_probabilities(self, obj):
        """Get class probabilities dictionary."""
        return obj.class_probabilities
