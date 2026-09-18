from django.urls import path

from ai.views import (
    CareerAnalysisView,
    JobCareerMatchView,
)


urlpatterns = [
    path(
        "career-analysis/",
        CareerAnalysisView.as_view(),
        name="career-analysis",
    ),

    path(
        "job-match/<int:job_id>/",
        JobCareerMatchView.as_view(),
        name="job-career-match",
    ),
]