from django.contrib import admin

from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ("start", "name", "email", "invite_sent", "created_at")
    search_fields = ("name", "email", "notes")
    date_hierarchy = "start"
    readonly_fields = ("google_event_id", "created_at")

    @admin.display(boolean=True)
    def invite_sent(self, obj):
        return bool(obj.google_event_id)
