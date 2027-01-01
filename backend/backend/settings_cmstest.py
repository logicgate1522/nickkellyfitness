"""Settings for running the copied dynamic-cms test suite (see backend/urls_cmstest.py). Never used by a server."""
from backend.settings import *  # noqa: F401,F403

ROOT_URLCONF = "backend.urls_cmstest"
