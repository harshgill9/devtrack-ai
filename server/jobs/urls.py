from django.urls import path

from jobs.views import (
    JobListCreateView,
    JobDetailView,
    JobMatchView,
    JobMatchHistoryView,
)


urlpatterns = [
    path("", JobListCreateView.as_view(), name="job-list-create"),

    path("match/", JobMatchView.as_view(), name="job-match"),

    path(
        "<int:job_id>/match-history/",
        JobMatchHistoryView.as_view(),
        name="job-match-history",
    ),

    path("<int:pk>/", JobDetailView.as_view(), name="job-detail"),
]