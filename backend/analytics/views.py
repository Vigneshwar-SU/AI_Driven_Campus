from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import UserAnalytics
from .serializers import UserAnalyticsSerializer


class UserAnalyticsViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for User Analytics.
    
    Provides read-only endpoints for analytics data.
    """
    queryset = UserAnalytics.objects.all()
    serializer_class = UserAnalyticsSerializer
    permission_classes = [IsAuthenticated]
    
    @action(detail=False, methods=['get'])
    def my_analytics(self, request):
        """
        Get analytics for the current user.
        
        GET /api/analytics/user-analytics/my_analytics/
        """
        try:
            analytics = request.user.analytics
            analytics.calculate_task_stats()
            analytics.calculate_attendance_rate()
            
            serializer = self.get_serializer(analytics)
            return Response(serializer.data)
        except UserAnalytics.DoesNotExist:
            return Response(
                {'error': 'Analytics not found for this user'},
                status=status.HTTP_404_NOT_FOUND
            )
    
    @action(detail=False, methods=['get'])
    def class_analytics(self, request):
        """
        Get class-wide analytics (admin only).
        
        GET /api/analytics/user-analytics/class_analytics/
        """
        if not request.user.is_admin and not request.user.is_staff:
            return Response(
                {'error': 'You do not have permission to view class analytics'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        analytics = UserAnalytics.objects.all()
        serializer = self.get_serializer(analytics, many=True)
        return Response(serializer.data)
