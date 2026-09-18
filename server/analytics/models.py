from django.db import models
from django.conf import settings

from resumes.models import Resume
from jobs.models import Job


class ResumeMatch(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="resume_matches"
    )

    resume = models.ForeignKey(
        Resume,
        on_delete=models.CASCADE,
        related_name="matches"
    )

    job = models.ForeignKey(
        Job,
        on_delete=models.CASCADE,
        related_name="resume_matches",
        null=True,
        blank=True
    )

    job_description = models.TextField()

    match_score = models.PositiveIntegerField(default=0)

    matched_skills = models.JSONField(default=list, blank=True)

    missing_skills = models.JSONField(default=list, blank=True)

    recommendations = models.JSONField(default=list, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.resume.title} - {self.match_score}%"