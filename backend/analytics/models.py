from django.db import models
from django.contrib.auth import get_user_model
from tasks.models import Task, Attendance

User = get_user_model()


class UserAnalytics(models.Model):
    """
    Analytics model for tracking user statistics.
    
    Attributes:
        user: Reference to user
        total_tasks: Total tasks assigned
        completed_tasks: Completed tasks count
        pending_tasks: Pending tasks count
        attendance_rate: Percentage of attendance
        last_updated: Last time analytics were calculated
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='analytics')
    total_tasks = models.IntegerField(default=0)
    completed_tasks = models.IntegerField(default=0)
    pending_tasks = models.IntegerField(default=0)
    attendance_rate = models.FloatField(default=0.0)
    last_updated = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'analytics_useranalytics'
        verbose_name = 'User Analytics'
        verbose_name_plural = 'User Analytics'
    
    def __str__(self):
        return f"Analytics for {self.user.name}"
    
    def calculate_task_stats(self):
        """Calculate task statistics for the user"""
        total = Task.objects.filter(assigned_to=self.user).count()
        completed = Task.objects.filter(
            assigned_to=self.user,
            status='completed'
        ).count()
        pending = Task.objects.filter(
            assigned_to=self.user,
            status='pending'
        ).count()
        
        self.total_tasks = total
        self.completed_tasks = completed
        self.pending_tasks = pending
        self.save()
    
    def calculate_attendance_rate(self):
        """Calculate attendance percentage for the user"""
        total_records = Attendance.objects.filter(user=self.user).count()
        if total_records == 0:
            self.attendance_rate = 0.0
        else:
            present = Attendance.objects.filter(
                user=self.user,
                status__in=['present', 'late']
            ).count()
            self.attendance_rate = (present / total_records) * 100
        self.save()
