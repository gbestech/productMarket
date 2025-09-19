from django.shortcuts import redirect
from django.contrib.auth.models import User
from rest_framework import generics
from .serializers import UserSerializer
from rest_framework.permissions import AllowAny, IsAuthenticated
from allauth.socialaccount.models import SocialAccount, SocialToken
from django.contrib.auth.decorators import login_required
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json


User = get_user_model()  # ✅ call the function, not assign it

class UserCreate(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    

class UserDetailsView(generics.RetrieveUpdateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


@login_required
def google_login_callback(request):
    user = request.user
    social_accounts = SocialAccount.objects.filter(user=user)  # ✅ lowercase
    print('Social Account for user', social_accounts)
    
    social_account = social_accounts.first()  # ✅ lowercase
    
    if not social_account:
        print('No social account for user:', user)
        return redirect('http://localhost:5173/login/callbacks/?error=NoSocialAcccount')  # ✅ fixed spacing
    
    token = SocialToken.objects.filter(account=social_account, account__provider="google").first()
    
    if token:
        print('Google account found', token.token)
        refresh = RefreshToken.for_user(user)
        access_token = str(refresh.access_token)
        return redirect(f'http://localhost:5173/login/callbacks/?access_token={access_token}')
    else:
        print('No token found for user', user)
        return redirect(f'http://localhost:5173/login/callbacks/?error=NoGoogleToken')  # ✅ fixed spacing
@csrf_exempt
def validate_google_token(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            google_access_token = data.get('access_token')
            print(google_access_token)
            
            if not google_access_token:
                return JsonResponse({'detail': 'Access token is missing'}, status =400)
            return JsonResponse({'valid':True})
        except json.JSONDecodeError:
            return JsonResponse({'detail': 'Invalide json'}, status =400)
    return JsonResponse({'detail': 'Method not allowed'}, status =505)