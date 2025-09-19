# serializers.py
from rest_framework import serializers
from .models import Product, Sale, SaleItem
from decimal import Decimal

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'description', 'price', 'quantity', 
            'sku', 'category', 'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']

    def validate_price(self, value):
        if value <= 0:
            raise serializers.ValidationError("Price must be greater than zero.")
        return value

    def validate_quantity(self, value):
        if value < 0:
            raise serializers.ValidationError("Quantity cannot be negative.")
        return value


class SaleItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(read_only=True)
    product_sku = serializers.CharField(read_only=True)
    total_price = serializers.DecimalField(max_digits=12, decimal_places=2, read_only=True)

    class Meta:
        model = SaleItem
        fields = [
            'id', 'product', 'product_name', 'product_sku', 
            'quantity', 'unit_price', 'total_price'
        ]

    def validate_quantity(self, value):
        if value <= 0:
            raise serializers.ValidationError("Quantity must be greater than zero.")
        return value

    def validate(self, data):
        # Check if product has enough stock
        product = data.get('product')
        quantity = data.get('quantity')
        
        if product and quantity:
            if quantity > product.quantity:
                raise serializers.ValidationError({
                    'quantity': f"Only {product.quantity} units available for {product.name}"
                })
        
        return data


class SaleSerializer(serializers.ModelSerializer):
    items = SaleItemSerializer(many=True)
    sale_number = serializers.CharField(read_only=True)
    created_by_name = serializers.CharField(source='created_by.fullname', read_only=True)

    class Meta:
        model = Sale
        fields = [
            'id', 'sale_number', 'total_amount', 'status',
            'customer_name', 'customer_phone', 'customer_email',
            'payment_method', 'amount_paid', 'change_amount',
            'created_by', 'created_by_name', 'created_at', 'updated_at',
            'notes', 'items'
        ]
        read_only_fields = ['created_at', 'updated_at', 'sale_number']

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError("Sale must have at least one item.")
        return value

    def validate_total_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError("Total amount must be greater than zero.")
        return value

    def validate_amount_paid(self, value):
        if value < 0:
            raise serializers.ValidationError("Amount paid cannot be negative.")
        return value

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        
        # Create the sale
        sale = Sale.objects.create(**validated_data)
        
        # Process each item
        total_calculated = Decimal('0.00')
        
        for item_data in items_data:
            product = item_data['product']
            quantity = item_data['quantity']
            unit_price = item_data.get('unit_price', product.price)
            
            # Check stock availability again
            if quantity > product.quantity:
                raise serializers.ValidationError(
                    f"Insufficient stock for {product.name}. Available: {product.quantity}, Requested: {quantity}"
                )
            
            # Create sale item
            sale_item = SaleItem.objects.create(
                sale=sale,
                product=product,
                quantity=quantity,
                unit_price=unit_price,
                product_name=product.name,
                product_sku=product.sku
            )
            
            # Update product stock
            product.quantity -= quantity
            product.save()
            
            total_calculated += sale_item.total_price
        
        # Verify total matches calculated total
        if abs(sale.total_amount - total_calculated) > Decimal('0.01'):
            raise serializers.ValidationError(
                f"Total amount mismatch. Expected: {total_calculated}, Received: {sale.total_amount}"
            )
        
        return sale

    def update(self, instance, validated_data):
        # For updates, we'll only allow changing status and customer info
        # Not allowing item changes to maintain data integrity
        allowed_fields = [
            'status', 'customer_name', 'customer_phone', 
            'customer_email', 'payment_method', 'amount_paid', 
            'change_amount', 'notes'
        ]
        
        for field in allowed_fields:
            if field in validated_data:
                setattr(instance, field, validated_data[field])
        
        instance.save()
        return instance


class SaleListSerializer(serializers.ModelSerializer):
    """Simplified serializer for listing sales"""
    created_by_name = serializers.CharField(source='created_by.fullname', read_only=True)
    items_count = serializers.IntegerField(source='items.count', read_only=True)

    class Meta:
        model = Sale
        fields = [
            'id', 'sale_number', 'total_amount', 'status',
            'customer_name', 'created_by_name', 'created_at',
            'items_count'
        ]