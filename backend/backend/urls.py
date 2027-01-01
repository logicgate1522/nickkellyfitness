from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.db import connection
from django.http import JsonResponse
from django.urls import include, path
from django.views.generic import RedirectView


def live(request):
    return JsonResponse({"status": "ok"})


def ready(request):
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
    except Exception:
        return JsonResponse({"status": "database unavailable"}, status=503)
    return JsonResponse({"status": "ok"})


admin.site.site_header = "Nick Kelly Fitness"
admin.site.site_title = "Nick Kelly Fitness"
admin.site.index_title = "Dashboard"

urlpatterns = [
    # AI access (R35): OAuth, the MCP gateway and /mcp-admin/ — before the project's other routes. Off until MCP_ENABLED=1.
    path("", include("mcp_access.urls")),
    path("", RedirectView.as_view(url="/admin/", permanent=False)),
    path("admin/", admin.site.urls),
    path("health/live/", live),
    path("health/ready/", ready),
    path("api/", include("enquiries.urls")),
    # dynamic-cms: the website's CMS (content, SEO, blog, forms inbox, images, tracking). NEXT_PUBLIC_API_URL = <origin>/cms
    path("cms/api/", include("api.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
else:
    # Images uploaded in the CMS. nginx serves /media/ from the volume once deploy/nginx/tls.conf is installed; until
    # then (a server set up before the CMS) Django answers, so uploads never show as broken.
    from django.urls import re_path
    from django.views.static import serve

    urlpatterns += [re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT})]
