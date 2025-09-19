from django.urls import path
from . import views
from .views import login_view


urlpatterns = [
    path("users/", views.users, name="user"),
    path("users/<int:pk>/", views.user_detail, name="users-detail"),
    
  
    path("login/", login_view, name="login"),
]
