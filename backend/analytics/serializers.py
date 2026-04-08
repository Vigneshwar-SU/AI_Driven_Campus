from rest_framework import serializers
from .models import UserAnalytics


class UserAnalyticsSerializer(serializers.ModelSerializer):
    """
    Serializer for UserAnalytics model.
    """
    user_name = serializers.CharField(source='user.name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = UserAnalytics
        fields = (
            'id', 'user', 'user_name', 'user_email',
            'total_tasks', 'completed_tasks', 'pending_tasks',
            'attendance_rate', 'last_updated'
        )
        read_only_fields = ('id', 'last_updated')
