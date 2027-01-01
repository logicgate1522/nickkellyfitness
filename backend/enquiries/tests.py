import json

from django.test import TestCase, override_settings

from .models import Enquiry


@override_settings(LEAD_API_TOKEN="test-token")
class EnquiryTests(TestCase):
    def send(self, body, token="test-token"):
        return self.client.post("/api/enquiries/", json.dumps(body), content_type="application/json",
                                headers={"Authorization": f"Bearer {token}"})

    def test_saves_an_enquiry(self):
        res = self.send({"name": "Sam", "contact": "07000 000000", "callVia": "Zoom", "site": "nickkellyfitness.co.uk",
                         "town": "x" * 500, "campaign": {"utm_source": "a"}, "status": "closed"})
        self.assertEqual(res.status_code, 201)
        enquiry = Enquiry.objects.get()
        self.assertEqual(enquiry.call_via, "Zoom")
        self.assertEqual(enquiry.site, "nickkellyfitness.co.uk")
        self.assertEqual(len(enquiry.town), 80)
        self.assertEqual(enquiry.status, Enquiry.Status.NEW)

    def test_rejects_wrong_token(self):
        self.assertEqual(self.send({"name": "Sam", "contact": "1"}, token="nope").status_code, 401)
        self.assertFalse(Enquiry.objects.exists())

    def test_requires_name_and_contact(self):
        self.assertEqual(self.send({"name": "Sam"}).status_code, 422)
        self.assertEqual(self.send([1]).status_code, 400)

    def test_health(self):
        self.assertEqual(self.client.get("/health/live/").status_code, 200)
        self.assertEqual(self.client.get("/health/ready/").status_code, 200)


class CmsFirstRunTests(TestCase):
    """The first start fills an empty CMS; later starts never touch what staff changed."""

    def test_loads_once_and_never_overwrites(self):
        from io import StringIO

        from django.core.management import call_command

        from api.models import ComponentData, PageSEO, SiteSettings
        call_command("cms_first_run", stdout=StringIO())
        site = SiteSettings.objects.get(pk=1)
        self.assertEqual(site.data["forms"]["notifyEmail"], "info@nickkellyfitness.com")
        self.assertTrue(ComponentData.objects.filter(name="form-enquiry").exists())
        self.assertTrue(ComponentData.objects.filter(name="form-callback").exists())
        self.assertGreater(PageSEO.objects.count(), 50)
        site.data["contact"] = {"email": "changed@example.org"}
        site.save()
        PageSEO.objects.create(path="new-page", data={})  # the id sequence moved past the loaded rows
        call_command("cms_first_run", stdout=StringIO())
        self.assertEqual(SiteSettings.objects.get(pk=1).data["contact"]["email"], "changed@example.org")
