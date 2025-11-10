from django.shortcuts import render

from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.permissions import AllowAny

from django.contrib.auth import get_user_model
from .serializers import AdminRegisterSerializer,LoginSerializer,UsersSerializer
from rest_framework_simplejwt.tokens import RefreshToken


User = get_user_model()

# Create your views here.
@api_view(['GET'])
def hello_world(request):
    return Response({"message":"hi Satya!"})

class AdminRegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = AdminRegisterSerializer
    permission_classes = [AllowAny]

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']

        refresh = RefreshToken.for_user(user)

        return Response({
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }, status=status.HTTP_200_OK)


from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_info(request):
    user = request.user
    return Response({
        "email": user.email,
        "username": user.username
    })

from django.contrib.auth import get_user_model
User = get_user_model()

class ListUsers(generics.ListAPIView):
   queryset = User.objects.all().order_by('-id')
   serializer_class = UsersSerializer
   permission_classes = [AllowAny]
