from django.contrib import admin

from .models import Testimonial


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("client_name", "company", "market", "order", "published_at")
    list_filter = ("market",)
    search_fields = ("client_name", "company", "quote")
    ordering = ("order", "-published_at")
