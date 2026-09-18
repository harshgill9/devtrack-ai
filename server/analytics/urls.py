from django.urls import path
from analytics.views import AnalyticsView

urlpatterns = [
    path("", AnalyticsView.as_view(), name="analytics"),
]