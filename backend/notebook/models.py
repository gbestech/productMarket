from django.db import models
from django.utils.text import slugify
from django.utils.crypto import get_random_string


class Product(models.Model):
    CATEGORY = (
        ('ELECTRONICS', 'Electronics'),
        ('FRUITS', 'Fruits'),
        ('DRINKS', 'Drinks'),
        ('GRAINS', 'Grains'),
        ('CLOTHING', 'Clothing'),
        ('ACCESSORIES', 'Accessories'),
    )

    name = models.CharField(max_length=200, unique=True)
    description = models.TextField(blank=True, null=True)
    slug = models.SlugField(unique=True, blank=True, null=True)
    sku = models.CharField(max_length=50, unique=True, blank=True, null=True)  # Stock Keeping Unit
    category = models.CharField(max_length=20, choices=CATEGORY, default="ELECTRONICS")
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    selling_price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)  # ✅ new field
    quantity = models.PositiveIntegerField(default=0)  # ✅ main inventory field
    total_value = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    selling_total_value = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)  # ✅ tracks selling price × quantity
    created = models.DateField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created"]

    def __str__(self):
        return f"{self.name} ({self.sku})"

    def save(self, *args, **kwargs):
        # Generate slug if not provided
        if not self.slug:
            slug_base = slugify(self.name)
            slug = slug_base
            if Product.objects.filter(slug=slug).exists():
                slug = f"{slug_base}-{get_random_string(5)}"
            self.slug = slug

        # Auto-generate SKU if not provided
        if not self.sku:
            base_sku = slugify(self.name).upper().replace("-", "")[:5]
            unique_suffix = get_random_string(5).upper()
            self.sku = f"{base_sku}-{unique_suffix}"

        # Auto-calculate total values
        if self.price and self.quantity is not None:
            self.total_value = self.price * self.quantity
        else:
            self.total_value = 0

        if self.selling_price and self.quantity is not None:
            self.selling_total_value = self.selling_price * self.quantity
        else:
            self.selling_total_value = 0

        super().save(*args, **kwargs)
