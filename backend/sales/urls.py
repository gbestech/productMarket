from django.urls import path
from . import views

urlpatterns = [
    path("sales/", views.sales, name="sales"),
    path("sales/<int:pk>/", views.sale_details, name="sale-details"),
]
