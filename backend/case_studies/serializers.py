from rest_framework import serializers

from .models import CaseStudy


class CaseStudySerializer(serializers.ModelSerializer):
    class Meta:
        model = CaseStudy
        fields = [
            "id",
            "market",
            "category",
            "title",
            "slug",
            "tag",
            "client_name",
            "stack",
            "timeline",
            "description",
            "quote",
            "order",
            "published_at",
        ]
