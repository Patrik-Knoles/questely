from rest_framework import serializers

from .models import Testimonial


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = [
            "id",
            "market",
            "client_name",
            "company",
            "quote",
            "order",
            "published_at",
        ]
