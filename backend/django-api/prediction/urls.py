"""
URL configuration for prediction app.
"""

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PredictionResultViewSet, health_check, predict_image

router = DefaultRouter()
router.register(r"history", PredictionResultViewSet, basename="prediction")

app_name = "prediction"

urlpatterns = [
    path("health/", health_check, name="health-check"),
    path("predict/", predict_image, name="predict-image"),
    path("", include(router.urls)),
]
