from django.urls import path

from .views import (
    NotificationListView,
    UnreadNotificationCountView,
    MarkNotificationAsReadView,
    MarkAllNotificationsAsReadView,
)


urlpatterns = [
    path(
        "",
        NotificationListView.as_view(),
        name="notifications",
    ),
    path(
        "unread-count/",
        UnreadNotificationCountView.as_view(),
        name="unread-notification-count",
    ),
    path(
        "<int:pk>/read/",
        MarkNotificationAsReadView.as_view(),
        name="mark-notification-read",
    ),
    path(
        "mark-all-read/",
        MarkAllNotificationsAsReadView.as_view(),
        name="mark-all-notifications-read",
    ),
]