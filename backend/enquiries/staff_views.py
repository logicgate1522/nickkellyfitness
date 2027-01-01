"""Staff-only reads and updates of the enquiries the old booking form saved (before the CMS inbox).

The same as the Django admin allows: read everything, change the status, add to the notes. Used by the AI tools in
mcp_tools.py, so a chat can never do more than staff can in the admin."""
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Enquiry

FIELDS = ("id", "received_at", "status", "name", "contact", "method", "train", "town", "coverage", "goal", "feeling", "barrier",
          "service", "times", "start", "programme", "call_via", "found", "site", "page", "referrer", "campaign", "notes")


def as_json(e):
    data = {f: getattr(e, f) for f in FIELDS}
    data["received_at"] = e.received_at.isoformat()
    data["status_label"] = e.get_status_display()
    return data


class EnquiryListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        rows = Enquiry.objects.all()
        if request.query_params.get("status") in Enquiry.Status.values:
            rows = rows.filter(status=request.query_params["status"])
        q = (request.query_params.get("q") or "").strip()[:80]
        if q:
            rows = rows.filter(Q(name__icontains=q) | Q(contact__icontains=q) | Q(town__icontains=q))
        try:
            page = max(1, int(request.query_params.get("page") or 1))
        except ValueError:
            page = 1
        start = (page - 1) * 20
        return Response({"total": rows.count(), "page": page, "statuses": dict(Enquiry.Status.choices),
                         "enquiries": [as_json(e) for e in rows[start:start + 20]]})


class EnquiryDetailView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request, pk):
        return Response(as_json(get_object_or_404(Enquiry, pk=pk)))

    def patch(self, request, pk):
        enquiry = get_object_or_404(Enquiry, pk=pk)
        data = request.data if isinstance(request.data, dict) else {}
        changed = []
        if "status" in data:
            if data["status"] not in Enquiry.Status.values:
                return Response({"status": f"One of: {', '.join(Enquiry.Status.values)}."}, status=status.HTTP_400_BAD_REQUEST)
            enquiry.status = data["status"]
            changed.append("status")
        note = str(data.get("note") or "").strip()[:2000]
        if note:
            who = getattr(request.user, "username", "") or "staff"
            stamp = timezone.localtime().strftime("%d %b %Y %H:%M")
            enquiry.notes = f"{enquiry.notes}\n\n[{stamp} · {who}] {note}".strip()
            changed.append("notes")
        if not changed:
            return Response({"detail": "Send a status or a note."}, status=status.HTTP_400_BAD_REQUEST)
        enquiry.save(update_fields=changed)
        return Response(as_json(enquiry))
