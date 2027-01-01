"""Test-only URLs: the dynamic-cms test suite (api/tests*.py) calls its endpoints at /api/…, where the framework
mounts the app. This project mounts it at /cms/api/ (backend/urls.py), so the suite runs with both:
    DJANGO_DEBUG=1 ./venv/bin/python manage.py test api --settings=backend.settings_cmstest
"""
from django.urls import include, path

from backend.urls import urlpatterns as site_urlpatterns

urlpatterns = [*site_urlpatterns, path("api/", include("api.urls"))]
