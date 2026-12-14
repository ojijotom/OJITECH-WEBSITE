
from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.throttling import AnonRateThrottle

from .models import Service, Project, Enquiry
from .serializers import (
    ServiceSerializer,
    ProjectSerializer,
    EnquirySerializer,
)


class PublicAPIThrottle(AnonRateThrottle):
    rate = "10/hour"


# List active services
class ServiceListAPIView(generics.ListAPIView):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]


# List published projects
class ProjectListAPIView(generics.ListAPIView):
    queryset = Project.objects.filter(is_published=True)
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]


# Retrieve a single published project
class ProjectDetailAPIView(generics.RetrieveAPIView):
    queryset = Project.objects.filter(is_published=True)
    serializer_class = ProjectSerializer
    lookup_field = "slug"
    permission_classes = [AllowAny]


# Receive customer enquiries
class EnquiryCreateAPIView(generics.CreateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer
    permission_classes = [AllowAny]
    throttle_classes = [PublicAPIThrottle]
