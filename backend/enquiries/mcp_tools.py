"""AI access (R35) to the enquiries the old booking form saved. New enquiries arrive in the CMS form inbox and
Contacts (universal tools); these are the earlier ones, with their status and Nick's notes."""
from typing import Literal

from pydantic import Field

from mcp_access.registry import WRITE, Args, capability
from mcp_access.results import Outcome, ToolError

from .staff_views import EnquiryDetailView, EnquiryListView

Status = Literal["new", "contacted", "client", "closed"]


class ListArgs(Args):
    status: Status | None = Field(None, description="Only enquiries with this status")
    search: str | None = Field(None, max_length=80, description="Part of a name, phone/email or town")
    page: int = Field(1, ge=1, le=500)


@capability("list_enquiries", scope="enquiries:read", title="List earlier enquiries", untrusted=True)
def list_enquiries(ctx, args: ListArgs):
    """Enquiries sent through the earlier booking form, newest first, 20 at a time: who, how to reach them, what they
    want (format, goal, town, times), where they found Nick, the status and notes. They hold personal details: show only
    what the user needs. New enquiries are in the form inbox (list_form_messages)."""
    return ctx.call(EnquiryListView, query={"status": args.status, "q": args.search, "page": args.page})


class One(Args):
    enquiry_id: int = Field(ge=1)


@capability("get_enquiry", scope="enquiries:read", title="Read one earlier enquiry", untrusted=True)
def get_enquiry(ctx, args: One):
    """One earlier enquiry with everything the visitor sent, its status and the notes."""
    return ctx.call(EnquiryDetailView, pk=args.enquiry_id)


class Update(Args):
    enquiry_id: int = Field(ge=1)
    status: Status | None = Field(None, description="new, contacted, client (became a client) or closed")
    note: str | None = Field(None, max_length=2000, description="Added to the notes with the date and your name")


@capability("update_enquiry", scope="enquiries:manage", title="Change an earlier enquiry", risk=WRITE)
def update_enquiry(ctx, args: Update):
    """Change the status of an earlier enquiry and/or add a note. Nothing is sent to the person."""
    if args.status is None and not args.note:
        raise ToolError("invalid_input", "Say what to change: status or note.")
    before = ctx.call(EnquiryDetailView, pk=args.enquiry_id)
    after = ctx.call(EnquiryDetailView, method="PATCH", data={k: v for k, v in (("status", args.status), ("note", args.note)) if v},
                     pk=args.enquiry_id)
    return Outcome(data={"id": after["id"], "status": after["status"], "notes": after["notes"]}, resource=f"enquiry:{args.enquiry_id}",
                   recovery=f"Set the status back to “{before['status']}” with update_enquiry; a note stays in the history.")
