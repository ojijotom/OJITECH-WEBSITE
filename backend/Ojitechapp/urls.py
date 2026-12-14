
from django.urls import path

from .views import (
    ServiceListAPIView,
    ProjectListAPIView,
    ProjectDetailAPIView,
    EnquiryCreateAPIView,
)

urlpatterns = [
    path("services/", ServiceListAPIView.as_view(), name="services"),
    path("projects/", ProjectListAPIView.as_view(), name="projects"),
    path(
        "projects/<slug:slug>/",
        ProjectDetailAPIView.as_view(),
        name="project-detail",
    ),
    path("enquiries/", EnquiryCreateAPIView.as_view(), name="enquiries"),
]
