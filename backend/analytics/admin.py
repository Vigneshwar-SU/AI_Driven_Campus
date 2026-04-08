from django.contrib import admin
from .models import UserAnalytics


@admin.register(UserAnalytics)
class UserAnalyticsAdmin(admin.ModelAdmin):
    """
    Admin configuration for UserAnalytics model.
    """
    list_display = ('user', 'total_tasks', 'completed_tasks', 'attendance_rate', 'last_updated')
    list_filter = ('last_updated',)
    search_fields = ('user__name', 'user__email')
    ordering = ('-last_updated',)
    readonly_fields = ('last_updated',)
    
    fieldsets = (
        ('User', {'fields': ('user',)}),
        ('Task Statistics', {'fields': ('total_tasks', 'completed_tasks', 'pending_tasks')}),
        ('Attendance', {'fields': ('attendance_rate',)}),
        ('Metadata', {'fields': ('last_updated',)}),
    )
