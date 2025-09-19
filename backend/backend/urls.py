from api.views import *
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.contrib import admin
from django.urls import path, include

from django.conf import settings
from django.conf.urls.static import static
urlpatterns = [
    path('admin/', admin.site.urls),
    path('',include ("notebook.urls")),
    path('', include('sales.urls')),
    path('', include('users.urls')),
    path('api/user/register/',UserCreate.as_view(),name ='usercreate'),
    path('api/token/',TokenObtainPairView.as_view(),name ='token_obtain_pair'),
    path('api/token/refresh/',TokenRefreshView.as_view(),name ='token_refresh'),
    path('api/auth/',include('rest_framework.urls')),
    path('account/', include('allauth.urls')),
    path('callback/',google_login_callback,name='google_callback'),
    path('api/auth/user',UserDetailsView.as_view(),name='user_details'),
    path('api/google/validate-token/', validate_google_token, name='validate_token'),
]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)