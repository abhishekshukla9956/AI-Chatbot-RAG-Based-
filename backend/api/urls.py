from django.urls import path
from . import views
from .views import register_user, get_user_profile
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path("health/", views.health),
    path("upload/", views.upload),
    path("query/", views.query),
    path("register/", register_user, name="register"),
    path("login/", TokenObtainPairView.as_view(), name="login"),
    path("token/refresh", TokenRefreshView.as_view(), name="token_refresh"),
    path("profile/", get_user_profile, name="profile"),

]
