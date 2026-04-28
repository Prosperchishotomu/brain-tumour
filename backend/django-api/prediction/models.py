"""
Django models for brain tumor prediction results.
"""

from django.db import models
from django.core.validators import FileExtensionValidator
import os


class PredictionResult(models.Model):
    """Model to store brain tumor analysis results."""
    
    RESULT_CHOICES = [
        ('GLIOMA', 'Glioma'),
        ('MENINGIOMA', 'Meningioma'),
        ('PITUITARY', 'Pituitary'),
        ('NO_TUMOR', 'No Tumor'),
        ('TUMOR_DETECTED', 'Tumor Detected'),
        ('INCONCLUSIVE', 'Inconclusive'),
    ]
    
    # Image data
    image = models.ImageField(
        upload_to='predictions/%Y/%m/%d/',
        help_text='Brain scan image uploaded for analysis'
    )
    filename = models.CharField(
        max_length=255,
        help_text='Original filename of the image'
    )
    
    # Prediction results from model
    result = models.CharField(
        max_length=20,
        choices=RESULT_CHOICES,
        help_text='Classification result'
    )
    confidence = models.FloatField(
        help_text='Confidence score of the prediction (0-1)'
    )
    tumor_probability = models.FloatField(
        help_text='Probability of tumor presence (0-1)'
    )
    
    # Detailed class probabilities from DL4J model
    glioma_probability = models.FloatField(default=0.0)
    meningioma_probability = models.FloatField(default=0.0)
    pituitary_probability = models.FloatField(default=0.0)
    no_tumor_probability = models.FloatField(default=0.0)
    
    # Metadata
    notes = models.TextField(
        blank=True,
        null=True,
        help_text='Optional notes about the prediction'
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # For tracking
    is_reviewed = models.BooleanField(default=False)
    reviewed_by = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        help_text='Name or ID of reviewer'
    )
    review_notes = models.TextField(
        blank=True,
        null=True,
        help_text='Reviewer comments'
    )
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['-created_at']),
            models.Index(fields=['result']),
            models.Index(fields=['filename']),
        ]
    
    def __str__(self):
        return f"Prediction {self.id}: {self.filename} - {self.result}"
    
    def get_image_url(self):
        """Get the full image URL."""
        if self.image:
            return self.image.url
        return None
    
    @property
    def class_probabilities(self):
        """Return all class probabilities as a dictionary."""
        return {
            'glioma': self.glioma_probability,
            'meningioma': self.meningioma_probability,
            'pituitary': self.pituitary_probability,
            'notumor': self.no_tumor_probability,
        }
