from django.contrib.auth.models import AbstractUser
from django.db import models


class CustomUser(AbstractUser):
    """
    Custom User Model with additional fields for Smart Campus.
    
    Attributes:
        ROLE_CHOICES: Defines available user roles
        name: Full name of the user
        email: Unique email address
        role: User role (student, staff, admin)
        phone: Optional phone number
        avatar: Optional profile picture
        bio: Optional biography
        created_at: Timestamp of user creation
        updated_at: Timestamp of last update
    """
    
    ROLE_CHOICES = (
        ('student', 'Student'),
        ('staff', 'Staff'),
        ('admin', 'Administrator'),
    )
    
    # Override username to use email
    username = models.CharField(max_length=150, unique=True, null=True, blank=True)
    email = models.EmailField(unique=True)
    name = models.CharField(max_length=255)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='student')
    phone = models.CharField(max_length=20, blank=True, null=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    bio = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['name', 'username']
    
    class Meta:
        db_table = 'users_customuser'
        verbose_name = 'User'
        verbose_name_plural = 'Users'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.name} ({self.email})"
    
    @property
    def is_admin(self):
        """Check if user is admin"""
        return self.role == 'admin'
    
    @property
    def is_staff_member(self):
        """Check if user is staff"""
        return self.role == 'staff'
    
    @property
    def is_student(self):
        """Check if user is student"""
        return self.role == 'student'
