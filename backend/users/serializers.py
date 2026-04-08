from rest_framework import serializers
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.conf import settings

User = get_user_model()


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """
    Custom JWT token serializer that includes user data.
    """
    
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        
        # Add custom claims
        token['email'] = user.email
        token['name'] = user.name
        token['role'] = user.role
        
        return token


class UserRegistrationSerializer(serializers.ModelSerializer):
    """
    Serializer for user registration.
    Handles validation and creation of new users.
    """
    password = serializers.CharField(write_only=True, required=True)
    password2 = serializers.CharField(write_only=True, required=True)
    admin_code = serializers.CharField(write_only=True, required=False, allow_blank=True)
    
    class Meta:
        model = User
        fields = ('email', 'name', 'password', 'password2', 'role', 'admin_code')
        extra_kwargs = {
            'password': {'write_only': True},
        }
    
    def validate(self, attrs):
        """Validate passwords match and admin code if registering as admin"""
        if attrs['password'] != attrs.pop('password2'):
            raise serializers.ValidationError("Passwords do not match.")
        
        role = attrs.get('role', 'student')
        admin_code = attrs.pop('admin_code', '')
        
        # Check admin code if registering as admin
        if role == 'admin':
            if not admin_code:
                raise serializers.ValidationError("Admin registration code is required.")
            if admin_code != settings.ADMIN_REGISTRATION_CODE:
                raise serializers.ValidationError("Invalid admin registration code.")
        
        return attrs
    
    def create(self, validated_data):
        """Create user with hashed password"""
        user = User.objects.create_user(
            email=validated_data['email'],
            name=validated_data['name'],
            password=validated_data['password'],
            role=validated_data.get('role', 'student'),
            username=validated_data['email'],  # Use email as username
        )
        return user


class UserSerializer(serializers.ModelSerializer):
    """
    Serializer for user profile information.
    """
    
    class Meta:
        model = User
        fields = (
            'id', 'email', 'name', 'role', 'phone', 
            'bio', 'avatar', 'is_active', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')


class UserUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for updating user profile.
    """
    
    class Meta:
        model = User
        fields = ('name', 'phone', 'bio', 'avatar')


class UserDetailSerializer(serializers.ModelSerializer):
    """
    Detailed serializer for user information.
    """
    
    class Meta:
        model = User
        fields = (
            'id', 'email', 'name', 'role', 'phone', 
            'bio', 'avatar', 'is_active', 'created_at', 'updated_at'
        )
