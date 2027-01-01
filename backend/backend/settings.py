"""Settings for the Nick Kelly Fitness backend. Everything secret comes from the environment."""
import os
import sys
from pathlib import Path

from django.core.exceptions import ImproperlyConfigured

BASE_DIR = Path(__file__).resolve().parent.parent
DEBUG = os.environ.get("DJANGO_DEBUG") == "1"


def env(name, dev_default=None):
    """Read a required setting. The default is only used when DEBUG is on."""
    value = os.environ.get(name) or (dev_default if DEBUG else None)
    if not value:
        raise ImproperlyConfigured(f"{name} must be set")
    return value


def env_list(name, default=""):
    return [v.strip() for v in os.environ.get(name, default).split(",") if v.strip()]


SECRET_KEY = env("DJANGO_SECRET_KEY", "dev-only-insecure-key")
ALLOWED_HOSTS = env_list("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1")
CSRF_TRUSTED_ORIGINS = env_list("DJANGO_CSRF_TRUSTED_ORIGINS")
# Shared with the frontend server, which is the only caller of the enquiry endpoint.
# The site no longer writes enquiries (forms go to the CMS inbox, /cms/api/forms/<name>/submit/); the endpoint and
# the admin stay for the historical records.
LEAD_API_TOKEN = env("LEAD_API_TOKEN", "dev-token")

# ---------------------------------------------------------------- dynamic-cms (the `api` app at /cms/api/)
# The website's own server and the CMS share REVALIDATE_SECRET: the backend signs its cache-refresh webhook
# (api/revalidation.py) with it and the site's server identifies itself with it (X-CMS-Frontend). Never public.
# Optional: without it (a server set up before the CMS) the site still works; pages then refresh on their own schedule
# instead of at once, and the launch check says so. deploy/scripts/bootstrap-vps.sh adds it to both env files.
REVALIDATE_SECRET = os.environ.get("REVALIDATE_SECRET") or ("dev-revalidate-secret" if DEBUG else "")
# Both sites' webhooks (comma-separated, CMS-063): the .com and .co.uk containers on the compose network.
FRONTEND_REVALIDATE_URL = os.environ.get("FRONTEND_REVALIDATE_URL") or (
    "http://localhost:3040/api/revalidate" if DEBUG else "http://frontend:3000/api/revalidate,http://frontend-uk:3000/api/revalidate")
FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:3040" if DEBUG else "https://nickkellyfitness.com")
# The origins of the website(s) that call the CMS with the staff session (both domains in production).
_SITE_ORIGINS = env_list("CMS_SITE_ORIGINS", "http://localhost:3040,http://127.0.0.1:3040" if DEBUG else
                        "https://nickkellyfitness.com,https://www.nickkellyfitness.com,https://nickkellyfitness.co.uk,https://www.nickkellyfitness.co.uk")
CORS_ALLOWED_ORIGINS = _SITE_ORIGINS
CORS_ALLOW_CREDENTIALS = True
CORS_ALLOW_HEADERS = [
    "accept", "accept-encoding", "authorization", "content-type", "dnt", "origin", "user-agent",
    "x-csrftoken", "x-cms-verify", "x-requested-with", "x-store-slug", "x-user-type",
]
CORS_ALLOW_METHODS = ["DELETE", "GET", "OPTIONS", "PATCH", "POST", "PUT"]
CSRF_TRUSTED_ORIGINS = [*CSRF_TRUSTED_ORIGINS, *[o for o in _SITE_ORIGINS if o not in CSRF_TRUSTED_ORIGINS]]

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",
    "rest_framework.authtoken",
    "corsheaders",
    "django_filters",
    "api",  # dynamic-cms: content, SEO, blog, forms, images, tracking (copied verbatim, never edited here)
    "enquiries",
]

# The project keeps Django's own users (the staff accounts that already exist). dynamic-cms follows
# settings.AUTH_USER_MODEL and its own CustomUser is swapped out (F9, CMS-060).

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "backend.urls"
WSGI_APPLICATION = "backend.wsgi.application"

TEMPLATES = [{
    "BACKEND": "django.template.backends.django.DjangoTemplates",
    "DIRS": [],
    "APP_DIRS": True,
    "OPTIONS": {"context_processors": [
        "django.template.context_processors.request",
        "django.contrib.auth.context_processors.auth",
        "django.contrib.messages.context_processors.messages",
    ]},
}]

# PostgreSQL in production. SQLite only for local development with DEBUG on.
if DEBUG and not os.environ.get("POSTGRES_HOST"):
    # A lock timeout: the CMS writes from several requests at once (form submission + tracking beacons).
    DATABASES = {"default": {"ENGINE": "django.db.backends.sqlite3", "NAME": BASE_DIR / "db.sqlite3", "OPTIONS": {"timeout": 20, "transaction_mode": "IMMEDIATE"}}}
else:
    DATABASES = {"default": {
        "ENGINE": "django.db.backends.postgresql",
        "HOST": env("POSTGRES_HOST"),
        "PORT": os.environ.get("POSTGRES_PORT", "5432"),
        "NAME": env("POSTGRES_DB"),
        "USER": env("POSTGRES_USER"),
        "PASSWORD": env("POSTGRES_PASSWORD"),
        "CONN_MAX_AGE": 60,
        "CONN_HEALTH_CHECKS": True,
        "OPTIONS": {"connect_timeout": 5},
    }}

# Test runs only: a fast hasher and a worker count that fits the machine (RESOURCE_PROFILE). Servers keep the strong one.
from django.conf.global_settings import PASSWORD_HASHERS as _HASHERS  # noqa: E402
from api.resource_profiles import password_hashers  # noqa: E402

PASSWORD_HASHERS = password_hashers(sys.argv, _HASHERS)
TEST_RUNNER = "api.test_runner.ResourceAwareRunner"

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": f"django.contrib.auth.password_validation.{n}"}
    for n in ("UserAttributeSimilarityValidator", "MinimumLengthValidator", "CommonPasswordValidator", "NumericPasswordValidator")
]

LANGUAGE_CODE = "en-gb"
TIME_ZONE = "Europe/London"
USE_I18N = True
USE_TZ = True
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
STORAGES = {
    "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},
    "staticfiles": {"BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage" if DEBUG
                    else "whitenoise.storage.CompressedManifestStaticFilesStorage"},
}

# CMS writes (page content, settings, a page's built-in blocks) are JSON bodies well over the old 64 KB.
DATA_UPLOAD_MAX_MEMORY_SIZE = 5 * 1024 * 1024

# Uploaded images (CMS image library). Served by nginx in production (deploy/nginx), by Django with DEBUG on.
MEDIA_URL = "/media/"
MEDIA_ROOT = Path(os.environ.get("MEDIA_ROOT", BASE_DIR / "media"))
MAX_UPLOAD_SIZE = 10 * 1024 * 1024
MAX_IMAGE_BYTES = int(os.environ.get("MAX_IMAGE_BYTES", str(10 * 1024 * 1024)))
MAX_IMAGE_DIMENSION = int(os.environ.get("MAX_IMAGE_DIMENSION", "12000"))
ALLOW_SVG_UPLOAD = os.environ.get("ALLOW_SVG_UPLOAD") == "1"
IMAGE_OPTIMIZE = os.environ.get("IMAGE_OPTIMIZE", "1") == "1"
IMAGE_OPTIMIZE_MAX_DIMENSION = int(os.environ.get("IMAGE_OPTIMIZE_MAX_DIMENSION", "2400"))
IMAGE_OPTIMIZE_WEBP_QUALITY = int(os.environ.get("IMAGE_OPTIMIZE_WEBP_QUALITY", "82"))

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.TokenAuthentication",
        "rest_framework.authentication.SessionAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.IsAuthenticatedOrReadOnly"],
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": int(os.environ.get("PAGE_SIZE", "20")),
    "DEFAULT_FILTER_BACKENDS": [
        "django_filters.rest_framework.DjangoFilterBackend",
        "rest_framework.filters.SearchFilter",
        "rest_framework.filters.OrderingFilter",
    ],
    "DEFAULT_RENDERER_CLASSES": ["rest_framework.renderers.JSONRenderer"],
    "URL_FORMAT_OVERRIDE": None,
    # api/throttles.py: staff and the site's own server (X-CMS-Frontend) skip the general limits.
    "DEFAULT_THROTTLE_CLASSES": [
        "api.throttles.SiteAwareAnonRateThrottle",
        "api.throttles.StaffExemptUserRateThrottle",
        "api.throttles.SiteAwareScopedRateThrottle",
    ],
    "DEFAULT_THROTTLE_RATES": {
        "anon": os.environ.get("THROTTLE_RATE_ANON", "120/minute"),
        "user": os.environ.get("THROTTLE_RATE_USER", "300/minute"),
        "form_submit": os.environ.get("THROTTLE_RATE_FORM_SUBMIT", "5/minute"),
        "events": os.environ.get("THROTTLE_RATE_EVENTS", "60/minute"),
        "journeys": os.environ.get("THROTTLE_RATE_JOURNEYS", "120/minute"),
        "verify": os.environ.get("THROTTLE_RATE_VERIFY", "240/minute"),
        "login": os.environ.get("THROTTLE_RATE_LOGIN", "10/minute"),
        "resolve": os.environ.get("THROTTLE_RATE_RESOLVE", "60/minute"),
    },
}

# Throttle counts and the CMS's resolver caches, shared by every gunicorn worker. `manage.py createcachetable`.
CACHES = (
    {"default": {"BACKEND": "django.core.cache.backends.redis.RedisCache", "LOCATION": os.environ["REDIS_URL"]}}
    if os.environ.get("REDIS_URL")
    else {"default": {"BACKEND": "django.core.cache.backends.db.DatabaseCache", "LOCATION": "cms_cache"}}
)

# Backend e-mail (tracking alerts). Lead e-mails go through FormSubmit.co from the site (Settings → Form notifications).
EMAIL_BACKEND = os.environ.get("EMAIL_BACKEND", "django.core.mail.backends.console.EmailBackend")
EMAIL_HOST = os.environ.get("EMAIL_HOST", "")
EMAIL_PORT = int(os.environ.get("EMAIL_PORT", "587"))
EMAIL_USE_TLS = os.environ.get("EMAIL_USE_TLS", "1") == "1"
EMAIL_HOST_USER = os.environ.get("EMAIL_HOST_USER", "")
EMAIL_HOST_PASSWORD = os.environ.get("EMAIL_HOST_PASSWORD", "")
DEFAULT_FROM_EMAIL = os.environ.get("DEFAULT_FROM_EMAIL", "noreply@nickkellyfitness.com")
FORM_NOTIFICATION_EMAIL = os.environ.get("FORM_NOTIFICATION_EMAIL", "")

# Tracking (R31–R33). Stored tool credentials are encrypted; without TRACKING_SECRET_KEY a key is derived from the
# Django secret key, so "Connect" works with no extra setup (F11).
def _derived_tracking_key(secret):
    import base64
    import hashlib
    return base64.urlsafe_b64encode(hashlib.sha256(f"dynamic-cms:tracking-credentials:{secret}".encode()).digest()).decode()


TRACKING_SECRET_KEY = os.environ.get("TRACKING_SECRET_KEY", "") or _derived_tracking_key(SECRET_KEY)
TRACKING_SECRET_KEY_OLD = os.environ.get("TRACKING_SECRET_KEY_OLD", "")
TRACKING_ALERT_EMAIL = os.environ.get("TRACKING_ALERT_EMAIL", "")
TRACKING_ALERT_WEBHOOK = os.environ.get("TRACKING_ALERT_WEBHOOK", "")
TRACKING_INLINE_DELIVERY = os.environ.get("TRACKING_INLINE_DELIVERY", "1") == "1"
TRACKING_DELIVERY_TIMEOUT = float(os.environ.get("TRACKING_DELIVERY_TIMEOUT", "3"))
TRUST_GEO_HEADERS = os.environ.get("TRUST_GEO_HEADERS", "1") == "1"
TRUST_FORWARDED_FOR = os.environ.get("TRUST_FORWARDED_FOR", "1") == "1"
GEOIP_DB_PATH = os.environ.get("GEOIP_DB_PATH", "")

# The colours and fonts staff may change (a copy of frontend/src/lib/look.json; api/look.py).
SITE_LOOK = os.environ.get("SITE_LOOK", str(BASE_DIR / "look.json"))
SITEMAP_SOURCES = env_list("SITEMAP_SOURCES")
PRODUCT_FACTS = ""

# Nginx terminates TLS and does the HTTP to HTTPS redirect. Redirecting here as well would
# break the plain HTTP calls between containers.
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SESSION_COOKIE_SECURE = not DEBUG
CSRF_COOKIE_SECURE = not DEBUG
# Staff sign in to the CMS with the admin session (session + CSRF, never a token in the browser). The CSRF secret
# lives in the session; the site gets its masked token from GET /cms/api/auth/csrf/.
SESSION_COOKIE_HTTPONLY = True
CSRF_COOKIE_HTTPONLY = True
CSRF_USE_SESSIONS = True
SESSION_COOKIE_AGE = int(os.environ.get("SESSION_COOKIE_AGE", str(60 * 60 * 12)))
# The API (api.nickkellyfitness.com) is on the same site as the website: Strict in production, Lax for local work.
SESSION_COOKIE_SAMESITE = CSRF_COOKIE_SAMESITE = os.environ.get("SESSION_COOKIE_SAMESITE") or ("Lax" if DEBUG else "Strict")
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_REFERRER_POLICY = "same-origin"
SECURE_HSTS_SECONDS = 0 if DEBUG else 31536000

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "handlers": {"console": {"class": "logging.StreamHandler"}},
    "root": {"handlers": ["console"], "level": "INFO"},
}

# ---------------------------------------------------------------- AI access (R35): Claude / ChatGPT
# mcp_access is copied verbatim from dynamic-cms; what is Nick's own is enquiries/mcp_tools.py and mcp_project.json.
# Off until MCP_ENABLED=1 with its public HTTPS address (MCP_GUIDE.md, Deploy).
from mcp_access.conf import configure as configure_mcp  # noqa: E402

configure_mcp(
    globals(),
    project="Nick Kelly Fitness",
    capability_modules=["enquiries.mcp_tools"],
    extra_scopes={
        "enquiries:read": "Read the enquiries the earlier booking form saved (they hold personal details)",
        "enquiries:manage": "Change the status of an earlier enquiry and add notes",
    },
)
