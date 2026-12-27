from django.contrib import admin

from .models import Enquiry


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ("name", "contact", "method", "town", "goal", "site", "status", "received_at")
    list_editable = ("status",)
    list_filter = ("status", "site", "train", "received_at")
    search_fields = ("name", "contact", "town")
    date_hierarchy = "received_at"
    # What the visitor sent stays as sent; only status and notes are edited.
    readonly_fields = tuple(
        f.name for f in Enquiry._meta.fields if f.name not in ("id", "status", "notes")
    )

    def has_add_permission(self, request):
        return False
