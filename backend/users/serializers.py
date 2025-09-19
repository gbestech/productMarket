from rest_framework import serializers
from .models import User
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})

    class Meta:
        model = User
        fields = [
            "id",
            "fullname",
            "gender",
            "role",
            "department",
            "phone",
            "email",
            "is_active",
            "is_staff",
            "password",  # include password
        ]
        extra_kwargs = {
            "email": {"required": True},
            "fullname": {"required": True},
            "phone": {"required": True},
        }

    def create(self, validated_data):
        # Pop password so we can set it properly
        password = validated_data.pop("password")
        user = User(**validated_data)
        user.set_password(password)   # 🔑 hash the password
        user.save()
        return user


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Add custom claims
        token["fullname"] = user.fullname
        token["role"] = user.role
        token["department"] = user.department
        return token
