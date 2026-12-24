import json
import logging

from django.conf import settings
from django.http import JsonResponse
from django.utils.crypto import constant_time_compare
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

from .models import Enquiry

logger = logging.getLogger(__name__)

# Field names the frontend sends that differ from the model.
ALIASES = {"call_via": "callVia"}
EDITED_BY_STAFF = {"id", "received_at", "status", "notes", "campaign"}


@csrf_exempt  # server-to-server call, authenticated by the token below
@require_POST
def create_enquiry(request):
    sent = request.headers.get("Authorization", "")
    if not constant_time_compare(sent, f"Bearer {settings.LEAD_API_TOKEN}"):
        return JsonResponse({"error": "Unauthorized"}, status=401)
    try:
        body = json.loads(request.body)
        assert isinstance(body, dict)
    except (ValueError, AssertionError):
        return JsonResponse({"error": "Bad request"}, status=400)

    data = {}
    for field in Enquiry._meta.fields:
        if field.name in EDITED_BY_STAFF:
            continue
        value = body.get(ALIASES.get(field.name, field.name))
        if isinstance(value, str):
            data[field.name] = value.replace("\x00", "").strip()[: field.max_length]
    if not data.get("name") or not data.get("contact"):
        return JsonResponse({"error": "Missing details"}, status=422)
    if isinstance(body.get("campaign"), dict):
        data["campaign"] = body["campaign"]

    enquiry = Enquiry.objects.create(**data)
    logger.info("Saved enquiry %s", enquiry.pk)  # no personal details in logs
    return JsonResponse({"saved": True}, status=201)
