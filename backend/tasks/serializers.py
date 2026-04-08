from rest_framework import serializers
from .models import Task, Attendance
from users.serializers import UserSerializer


class TaskSerializer(serializers.ModelSerializer):
    """
    Serializer for Task model.
    Includes user information for assigned_to and created_by.
    """
    assigned_to_user = UserSerializer(source='assigned_to', read_only=True)
    created_by_user = UserSerializer(source='created_by', read_only=True)
    is_overdue = serializers.SerializerMethodField(read_only=True)
    
    class Meta:
        model = Task
        fields = (
            'id', 'title', 'description', 'status', 'priority',
            'assigned_to', 'assigned_to_user', 'created_by', 'created_by_user',
            'due_date', 'is_overdue', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')
    
    def get_is_overdue(self, obj):
        return obj.is_overdue


class TaskCreateUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating and updating tasks.
    """
    
    class Meta:
        model = Task
        fields = (
            'title', 'description', 'status', 'priority',
            'assigned_to', 'due_date'
        )


class AttendanceSerializer(serializers.ModelSerializer):
    """
    Serializer for Attendance model.
    """
    user_name = serializers.CharField(source='user.name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = Attendance
        fields = (
            'id', 'user', 'user_name', 'user_email',
            'date', 'status', 'notes', 'created_at'
        )
        read_only_fields = ('id', 'created_at')


class AttendanceCreateUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating and updating attendance.
    """
    
    class Meta:
        model = Attendance
        fields = ('user', 'date', 'status', 'notes')
