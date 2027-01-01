from django.urls import path

from . import staff_views, views

urlpatterns = [
    path("enquiries/", views.create_enquiry),
    # Staff only (the AI tools in mcp_tools.py call these): the historic enquiries, their status and notes.
    path("enquiries/staff/", staff_views.EnquiryListView.as_view(), name="enquiries-staff"),
    path("enquiries/staff/<int:pk>/", staff_views.EnquiryDetailView.as_view(), name="enquiries-staff-detail"),
]
