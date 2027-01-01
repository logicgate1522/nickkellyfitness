"""Fill an empty CMS on its first start: settings (contact, collections, SEO defaults, form notifications, the AI block, the
approved tracking plan), the enquiry and call-back form definitions, per-page SEO, the articles and online entries.

Runs before the web server starts (Dockerfile). It does nothing once the CMS has its settings row, so it never overwrites
what staff have changed. The data is backend/cms_initial.json, exported from the integration database (the same content
the frontend's `npm run cms:seed` writes)."""
from pathlib import Path

from django.core.management import call_command
from django.core.management.base import BaseCommand
from django.core.management.color import no_style
from django.db import connection, transaction

FIXTURE = Path(__file__).resolve().parents[3] / "cms_initial.json"


class Command(BaseCommand):
    help = "Load the site's initial CMS content once, when the CMS is still empty."

    def handle(self, *args, **options):
        from api.models import SiteSettings
        if SiteSettings.objects.filter(pk=1).exists():
            self.stdout.write("cms_first_run: the CMS already has its content, nothing loaded")
            return
        if not FIXTURE.exists():
            self.stdout.write(f"cms_first_run: {FIXTURE.name} not found, nothing loaded")
            return
        with transaction.atomic():
            call_command("loaddata", str(FIXTURE), verbosity=0)
            # Rows came with their ids: move each table's id sequence past them (PostgreSQL).
            from django.apps import apps
            sql = connection.ops.sequence_reset_sql(no_style(), list(apps.get_app_config("api").get_models()))
            with connection.cursor() as cursor:
                for statement in sql:
                    cursor.execute(statement)
        self.stdout.write(self.style.SUCCESS("cms_first_run: initial CMS content loaded"))
