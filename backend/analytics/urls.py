from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserAnalyticsViewSet

# Create router for viewsets
router = DefaultRouter()
router.register(r'user-analytics', UserAnalyticsViewSet, basename='user-analytics')

app_name = 'analytics'

urlpatterns = [
    path('', include(router.urls)),
]
