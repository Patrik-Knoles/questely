from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from rest_framework import serializers


class BookingRequestSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    guests = serializers.ListField(child=serializers.EmailField(), max_length=10, required=False, default=list)
    notes = serializers.CharField(max_length=2000, required=False, allow_blank=True, default="")
    start = serializers.DateTimeField()
    timezone = serializers.CharField(max_length=64)

    def validate_timezone(self, value):
        try:
            ZoneInfo(value)
        except (ZoneInfoNotFoundError, ValueError):
            raise serializers.ValidationError("Unknown time zone.")
        return value

    def validate(self, data):
        # Drop duplicates and the booker's own address from the guest list.
        own = data["email"].lower()
        seen, guests = set(), []
        for g in data.get("guests", []):
            key = g.lower()
            if key != own and key not in seen:
                seen.add(key)
                guests.append(g)
        data["guests"] = guests
        return data
