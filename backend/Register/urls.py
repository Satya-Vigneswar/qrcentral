from django.urls import path
from .views import hello_world,AdminRegisterView,LoginView,get_user_info,ListUsers
from rest_framework_simplejwt.views import TokenRefreshView


urlpatterns = [
    path('hello/',hello_world,name='helloworld'),
    path('register/admin/', AdminRegisterView.as_view(), name='admin-register'),
    path('login/', LoginView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('user/', get_user_info),
    
    path('register/displayUsers/',ListUsers.as_view(),name='users-list'),

]