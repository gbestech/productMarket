# models.py
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from decimal import Decimal

User = get_user_model()

class Product(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.PositiveIntegerField(default=0)  # Available stock
    sku = models.CharField(max_length=50, unique=True, blank=True, null=True)
    category = models.CharField(max_length=100, blank=True, null=True)
    
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} - ₦{self.price}"

    class Meta:
        ordering = ['name']
        indexes = [
            models.Index(fields=['name']),
            models.Index(fields=['is_active']),
        ]


class Sale(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
        ('refunded', 'Refunded'),
    ]

    # Sale information
    sale_number = models.CharField(max_length=20, unique=True, blank=True)
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='completed')
    
    # Customer information (optional for now)
    customer_name = models.CharField(max_length=200, blank=True, null=True)
    customer_phone = models.CharField(max_length=20, blank=True, null=True)
    customer_email = models.EmailField(blank=True, null=True)
    
    # Payment information
    payment_method = models.CharField(max_length=50, default='cash')
    amount_paid = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    change_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    
    # Tracking
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    notes = models.TextField(blank=True, null=True)

    def save(self, *args, **kwargs):
        if not self.sale_number:
            # Generate sale number: SALE-YYYYMMDD-XXXX
            today = timezone.now().strftime('%Y%m%d')
            last_sale = Sale.objects.filter(
                sale_number__startswith=f'SALE-{today}'
            ).order_by('sale_number').last()
            
            if last_sale:
                last_number = int(last_sale.sale_number.split('-')[-1])
                new_number = last_number + 1
            else:
                new_number = 1
                
            self.sale_number = f'SALE-{today}-{new_number:04d}'
        
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.sale_number} - ₦{self.total_amount}"

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['sale_number']),
            models.Index(fields=['status']),
            models.Index(fields=['created_at']),
        ]


class SaleItem(models.Model):
    sale = models.ForeignKey(Sale, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    total_price = models.DecimalField(max_digits=12, decimal_places=2)
    
    # Track product details at time of sale (in case product changes later)
    product_name = models.CharField(max_length=200)
    product_sku = models.CharField(max_length=50, blank=True, null=True)

    def save(self, *args, **kwargs):
        # Auto-calculate total price
        self.total_price = self.quantity * self.unit_price
        
        # Save product details
        if not self.product_name:
            self.product_name = self.product.name
        if not self.product_sku:
            self.product_sku = self.product.sku
            
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.product_name} x {self.quantity} = ₦{self.total_price}"

    class Meta:
        indexes = [
            models.Index(fields=['sale', 'product']),
        ]