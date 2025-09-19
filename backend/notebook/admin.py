from django.contrib import admin
from .models import Product




class ProductAdmin(admin.ModelAdmin):
    list_display = ["name","quantity","price", "selling_price", "total_value", "category", "created","updated"]

admin.site.register(Product, ProductAdmin)

