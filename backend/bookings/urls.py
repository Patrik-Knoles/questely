from django.urls import path

from .views import BookingCreateView, SlotsView

urlpatterns = [
    path("", BookingCreateView.as_view(), name="booking-create"),
    path("slots/", SlotsView.as_view(), name="booking-slots"),
]
