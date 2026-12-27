from django.db import models


class Enquiry(models.Model):
    class Status(models.TextChoices):
        NEW = "new", "New"
        CONTACTED = "contacted", "Contacted"
        CLIENT = "client", "Became a client"
        CLOSED = "closed", "Closed"

    name = models.CharField(max_length=80)
    contact = models.CharField(max_length=120)
    method = models.CharField(max_length=20, blank=True)
    train = models.CharField("format", max_length=20, blank=True)
    town = models.CharField(max_length=80, blank=True)
    coverage = models.CharField(max_length=20, blank=True)
    goal = models.CharField(max_length=40, blank=True)
    feeling = models.CharField(max_length=120, blank=True)
    barrier = models.CharField("held back by", max_length=120, blank=True)
    service = models.CharField("wants", max_length=120, blank=True)
    times = models.CharField("preferred times", max_length=200, blank=True)
    start = models.CharField("starting", max_length=40, blank=True)
    programme = models.CharField(max_length=40, blank=True)
    call_via = models.CharField("free call by", max_length=40, blank=True)
    found = models.CharField("found via", max_length=40, blank=True)
    # The database default lets an older backend keep saving enquiries after a rollback.
    site = models.CharField("website", max_length=60, blank=True, default="", db_default="")
    page = models.CharField("from page", max_length=120, blank=True)
    referrer = models.CharField(max_length=200, blank=True)
    campaign = models.JSONField(default=dict, blank=True)

    received_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=Status, default=Status.NEW)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ["-received_at"]
        verbose_name_plural = "enquiries"

    def __str__(self):
        return f"{self.name} ({self.contact})"
