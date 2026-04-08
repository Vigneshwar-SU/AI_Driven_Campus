"""
Custom permissions for role-based access control.
"""

from rest_framework import permissions
from django.contrib.auth import get_user_model

User = get_user_model()


class IsAdmin(permissions.BasePermission):
    """
    Allows access only to admin users.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == 'admin')


class IsAdminOrStaff(permissions.BasePermission):
    """
    Allows access to admin and staff users.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and 
                   request.user.role in ['admin', 'staff'])


class IsStudent(permissions.BasePermission):
    """
    Allows access only to student users.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == 'student')


class IsOwnerOrAdmin(permissions.BasePermission):
    """
    Allows a user to edit their own profile or admin to edit any profile.
    """
    def has_object_permission(self, request, view, obj):
        return obj == request.user or request.user.role == 'admin'


class CanManageUsers(permissions.BasePermission):
    """
    Allows admin to manage users.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == 'admin')


class CanViewTasks(permissions.BasePermission):
    """
    - Admins and Staff can view all tasks
    - Students can only view their own tasks
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)

    def has_object_permission(self, request, view, obj):
        # Admin and Staff can view all tasks
        if request.user.role in ['admin', 'staff']:
            return True
        # Students can only view their own tasks
        return obj.assigned_to == request.user


class CanManageTasks(permissions.BasePermission):
    """
    - Admins can manage all tasks
    - Staff can create and edit tasks
    - Students can only edit their own tasks
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)

    def has_object_permission(self, request, view, obj):
        # Admin can manage all tasks
        if request.user.role == 'admin':
            return True
        # Staff can edit tasks they created or assigned
        if request.user.role == 'staff':
            return obj.created_by == request.user
        # Students can only edit their own tasks
        return obj.assigned_to == request.user


class CanCreateTask(permissions.BasePermission):
    """
    - Admins and Staff can create tasks for anyone
    - Students can only create tasks (auto-assigned to them)
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)
