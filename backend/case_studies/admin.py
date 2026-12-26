from django.contrib import admin

from .models import CaseStudy


@admin.register(CaseStudy)
class CaseStudyAdmin(admin.ModelAdmin):
    list_display = ("title", "market", "category", "tag", "client_name", "order", "published_at")
    list_filter = ("market", "category")
    search_fields = ("title", "client_name", "tag", "description")
    ordering = ("order", "-published_at")
