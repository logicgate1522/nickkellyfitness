"""The CMS look file exists twice: the website's src/lib/look.json (what the site applies) and the backend's copy
(settings.SITE_LOOK, what api/look.py accepts). They must be the same file."""
import json
from pathlib import Path

from django.conf import settings
from django.test import SimpleTestCase


class LookFileTests(SimpleTestCase):
    def test_backend_copy_matches_the_site(self):
        site = Path(settings.BASE_DIR).parent / "frontend" / "src" / "lib" / "look.json"
        if not site.exists():  # the backend image is built without the frontend
            self.skipTest("frontend not next to the backend")
        self.assertEqual(json.loads(Path(settings.SITE_LOOK).read_text()), json.loads(site.read_text()))
