from rest_framework import serializers
from .models import Product


class ProductSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source="get_category_display", read_only=True)  # human-readable category

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "description",
            "slug",
            "sku",
            "price",
            "selling_price",
            "total_value",
            "quantity",
            "category",
            "category_display",
            "created",
            "updated",
        ]
        read_only_fields = ["slug", "sku", "created", "updated"]  # auto-generated fields
