from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from django.db.models import Q
from .models import Task, Attendance
from .serializers import (
    TaskSerializer,
    TaskCreateUpdateSerializer,
    AttendanceSerializer,
    AttendanceCreateUpdateSerializer,
)
from core.permissions import CanViewTasks, CanManageTasks, CanCreateTask


class TaskViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Task management with role-based access control.
    
    - Admin: Can view and manage all tasks
    - Staff: Can view all tasks, create and manage tasks they created
    - Student: Can only view and manage their own tasks
    """
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated, CanViewTasks]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['status', 'priority', 'assigned_to', 'created_by']
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'due_date', 'priority']
    ordering = ['-created_at']
    
    def get_queryset(self):
        """
        Filter tasks based on user role.
        - Admin: See all tasks
        - Staff: See all tasks
        - Student: See only their assigned tasks
        """
        user = self.request.user
        
        if user.role in ['admin', 'staff']:
            return Task.objects.all()
        elif user.role == 'student':
            return Task.objects.filter(
                Q(assigned_to=user) | Q(created_by=user)
            )
        
        return Task.objects.none()
    
    def get_serializer_class(self):
        """
        Return appropriate serializer based on action.
        """
        if self.action in ['create', 'update', 'partial_update']:
            return TaskCreateUpdateSerializer
        return TaskSerializer
    
    def perform_create(self, serializer):
        """
        Create a new task with the current user as creator.
        """
        serializer.save(created_by=self.request.user)
    
    @action(detail=False, methods=['get'])
    def my_tasks(self, request):
        """
        Get all tasks assigned to the current user.
        
        GET /api/tasks/tasks/my_tasks/
        """
        tasks = Task.objects.filter(assigned_to=request.user)
        serializer = self.get_serializer(tasks, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def created_by_me(self, request):
        """
        Get all tasks created by the current user.
        
        GET /api/tasks/tasks/created_by_me/
        """
        tasks = Task.objects.filter(created_by=request.user)
        serializer = self.get_serializer(tasks, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def pending_tasks(self, request):
        """
        Get all pending tasks assigned to the current user.
        
        GET /api/tasks/tasks/pending_tasks/
        """
        tasks = Task.objects.filter(
            assigned_to=request.user,
            status='pending'
        )
        serializer = self.get_serializer(tasks, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['patch'])
    def update_status(self, request, pk=None):
        """
        Update the status of a task.
        
        PATCH /api/tasks/tasks/{id}/update_status/
        """
        task = self.get_object()
        new_status = request.data.get('status')
        
        if new_status not in dict(Task.STATUS_CHOICES):
            return Response(
                {'error': f'Invalid status. Choose from: {dict(Task.STATUS_CHOICES).keys()}'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        task.status = new_status
        task.save()
        
        serializer = self.get_serializer(task)
        return Response(serializer.data)


class AttendanceViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Attendance management.
    
    Provides CRUD operations for attendance records.
    """
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['user', 'status', 'date']
    search_fields = ['user__name', 'user__email']
    ordering_fields = ['date', 'created_at']
    ordering = ['-date']
    
    def get_serializer_class(self):
        """
        Return appropriate serializer based on action.
        """
        if self.action in ['create', 'update', 'partial_update']:
            return AttendanceCreateUpdateSerializer
        return AttendanceSerializer
    
    @action(detail=False, methods=['get'])
    def my_attendance(self, request):
        """
        Get attendance records for the current user.
        
        GET /api/tasks/attendance/my_attendance/
        """
        attendances = Attendance.objects.filter(user=request.user)
        serializer = self.get_serializer(attendances, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'])
    def mark_attendance(self, request):
        """
        Mark attendance for a user.
        
        POST /api/tasks/attendance/mark_attendance/
        Requires: user (optional, defaults to current user), date, status
        """
        user = request.data.get('user', request.user.id)
        data = {
            'user': user,
            'date': request.data.get('date'),
            'status': request.data.get('status', 'present'),
            'notes': request.data.get('notes', ''),
        }
        
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        
        return Response(serializer.data, status=status.HTTP_201_CREATED)
