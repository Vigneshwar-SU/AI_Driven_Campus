from django.contrib import admin
from .models import Task, Attendance


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    """
    Admin configuration for Task model.
    """
    list_display = ('title', 'status', 'priority', 'assigned_to', 'due_date', 'created_at')
    list_filter = ('status', 'priority', 'created_at')
    search_fields = ('title', 'description', 'assigned_to__name', 'created_by__name')
    ordering = ('-created_at',)
    readonly_fields = ('created_at', 'updated_at')
    
    fieldsets = (
        ('Task Information', {'fields': ('title', 'description')}),
        ('Assignment', {'fields': ('assigned_to', 'created_by')}),
        ('Status & Priority', {'fields': ('status', 'priority')}),
        ('Dates', {'fields': ('due_date', 'created_at', 'updated_at')}),
    )


@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    """
    Admin configuration for Attendance model.
    """
    list_display = ('user', 'date', 'status', 'created_at')
    list_filter = ('status', 'date')
    search_fields = ('user__name', 'user__email')
    ordering = ('-date',)
    readonly_fields = ('created_at',)
    
    fieldsets = (
        ('Attendance Information', {'fields': ('user', 'date', 'status')}),
        ('Notes', {'fields': ('notes',)}),
        ('Metadata', {'fields': ('created_at',)}),
    )
