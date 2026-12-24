from django.urls import path

from . import views

urlpatterns = [path("enquiries/", views.create_enquiry)]
