from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("core.urls")),
    path("api/case-studies/", include("case_studies.urls")),
    path("api/testimonials/", include("testimonials.urls")),
    path("api/bookings/", include("bookings.urls")),
]
