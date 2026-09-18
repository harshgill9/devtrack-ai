# from attr import attrs
from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
        )

    def create(self, validated_data):
        password = validated_data.pop("password")

        user = User(**validated_data)
        user.set_password(password)
        user.save()

        return user

class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        user = self.context["request"].user

        if not user.check_password(attrs["old_password"]):
            raise serializers.ValidationError({
                "old_password": "Current password is incorrect."
            })

        if attrs["new_password"] != attrs["confirm_password"]:
            raise serializers.ValidationError({
                "confirm_password": "New passwords do not match."
            })

        if attrs["old_password"] == attrs["new_password"]:
            raise serializers.ValidationError({
                "new_password": "New password must be different from current password."
            })

        new_password = attrs["new_password"]

        if len(new_password) < 8:
            raise serializers.ValidationError({
                "new_password": "Password must be at least 8 characters long."
            })

        if not any(char.isupper() for char in new_password):
            raise serializers.ValidationError({
                "new_password": "Password must contain at least one capital letter."
            })

        if not any(char.isdigit() for char in new_password):
            raise serializers.ValidationError({
                "new_password": "Password must contain at least one number."
            })

        if not any(not char.isalnum() for char in new_password):
            raise serializers.ValidationError({
                "new_password": "Password must contain at least one special character."
            })

        return attrs

    def save(self, **kwargs):
        user = self.context["request"].user
        user.set_password(self.validated_data["new_password"])
        user.save()

        return user
    
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "bio",
            "profile_picture",
            "github_username",
            "linkedin_url",
            "portfolio_url",
        )
        read_only_fields = ("id", "email")