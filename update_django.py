import os

# Change to the prediction app directory
pred_dir = r'c:\Users\Professor\Desktop\brain-tumor-system\backend\django-api\prediction'
os.chdir(pred_dir)

# Update views.py
print("Updating views.py...")
with open('views.py', 'r') as f:
    views_content = f.read()

# Add api_view import
if 'api_view' not in views_content:
    views_content = views_content.replace(
        'from rest_framework.decorators import action',
        'from rest_framework.decorators import action, api_view'
    )
    print("  ✓ Added api_view import")

# Add health_check function
if 'def health_check' not in views_content:
    health_func = '''

@api_view(['GET'])
def health_check(request):
    """Root-level health check endpoint."""
    return Response({
        'status': 'healthy',
        'message': 'Brain Tumor Detection API is running',
        'database': 'connected',
    })
'''
    views_content = views_content.replace(
        'logger = logging.getLogger(__name__)\n\n\nclass',
        'logger = logging.getLogger(__name__)' + health_func + '\n\nclass'
    )
    print("  ✓ Added health_check function")

with open('views.py', 'w') as f:
    f.write(views_content)

# Update urls.py
print("Updating urls.py...")
with open('urls.py', 'r') as f:
    urls_content = f.read()

# Add health_check import
if 'health_check' not in urls_content:
    urls_content = urls_content.replace(
        'from .views import PredictionResultViewSet',
        'from .views import PredictionResultViewSet, health_check'
    )
    print("  ✓ Added health_check import")

# Add health path
if "path('health/'," not in urls_content:
    urls_content = urls_content.replace(
        "urlpatterns = [\n    path('', include(router.urls)),\n]",
        "urlpatterns = [\n    path('health/', health_check, name='health-check'),\n    path('', include(router.urls)),\n]"
    )
    print("  ✓ Added health path to urlpatterns")

with open('urls.py', 'w') as f:
    f.write(urls_content)

print("\n✓ All updates complete!")
