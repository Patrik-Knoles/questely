from rest_framework import viewsets

from .models import Testimonial
from .serializers import TestimonialSerializer


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = TestimonialSerializer

    def get_queryset(self):
        queryset = Testimonial.objects.all()
        market = self.request.query_params.get("market")
        if market:
            queryset = queryset.filter(market=market)
        return queryset
