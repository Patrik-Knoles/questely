from rest_framework import viewsets

from .models import CaseStudy
from .serializers import CaseStudySerializer


class CaseStudyViewSet(viewsets.ReadOnlyModelViewSet):
    """Public read-only endpoint. Writes happen through the Django admin
    (see DESIGN.md/ARCHITECTURE.md — no public write API in v1)."""

    serializer_class = CaseStudySerializer
    lookup_field = "slug"

    def get_queryset(self):
        queryset = CaseStudy.objects.all()
        market = self.request.query_params.get("market")
        if market:
            queryset = queryset.filter(market=market)
        category = self.request.query_params.get("category")
        if category:
            queryset = queryset.filter(category=category)
        return queryset
