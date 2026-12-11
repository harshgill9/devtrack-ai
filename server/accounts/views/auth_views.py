from django.contrib.auth import get_user_model
from django.db.models import Q

from rest_framework import generics, permissions, serializers  # type: ignore[import-not-found]
from rest_framework_simplejwt.views import TokenObtainPairView  # type: ignore[import-not-found]
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer  # type: ignore[import-not-found]
from rest_framework_simplejwt.exceptions import AuthenticationFailed  # type: ignore[import-not-found]

from accounts.serializers.auth_serializer import (
    RegisterSerializer,
    UserSerializer,
    ChangePasswordSerializer,
)


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer


class LoginSerializer(TokenObtainPairSerializer):
    username_field = "identifier"

    identifier = serializers.CharField()

    def validate(self, attrs):
        identifier = attrs.get("identifier")
        password = attrs.get("password")

        User = get_user_model()

        user = User.objects.filter(
            Q(email__iexact=identifier) |
            Q(username__iexact=identifier)
        ).distinct().first()

        if (
            user is None
            or not user.check_password(password)
            or not user.is_active
        ):
            raise AuthenticationFailed(
                "Invalid email/username or password."
            )

        refresh = self.get_token(user)

        return {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }


class LoginView(TokenObtainPairView):
    serializer_class = LoginSerializer


class UserProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user


class ChangePasswordView(generics.UpdateAPIView):
    serializer_class = ChangePasswordSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user