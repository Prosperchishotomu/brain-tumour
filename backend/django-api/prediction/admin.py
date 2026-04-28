"""
Django admin configuration for prediction app.
"""

from django.contrib import admin
from .models import PredictionResult


@admin.register(PredictionResult)
class PredictionResultAdmin(admin.ModelAdmin):
    """Admin interface for prediction results."""
    
    list_display = (
        'id',
        'filename',
        'result',
        'confidence',
        'created_at',
        'is_reviewed',
    )
    list_filter = ('result', 'is_reviewed', 'created_at')
    search_fields = ('filename', 'notes', 'review_notes')
    readonly_fields = (
        'created_at',
        'updated_at',
        'glioma_probability',
        'meningioma_probability',
        'pituitary_probability',
        'no_tumor_probability',
    )
    
    fieldsets = (
        ('Image Information', {
            'fields': ('image', 'filename')
        }),
        ('Prediction Results', {
            'fields': (
                'result',
                'confidence',
                'tumor_probability',
            )
        }),
        ('Class Probabilities', {
            'fields': (
                'glioma_probability',
                'meningioma_probability',
                'pituitary_probability',
                'no_tumor_probability',
            )
        }),
        ('Notes', {
            'fields': ('notes',),
            'classes': ('collapse',),
        }),
        ('Review Information', {
            'fields': (
                'is_reviewed',
                'reviewed_by',
                'review_notes',
            ),
            'classes': ('collapse',),
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',),
        }),
    )
