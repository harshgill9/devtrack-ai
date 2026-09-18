from rest_framework.views import APIView
from rest_framework.response import Response
from resumes.models import Resume
from resumes.utils.pdf_extractor import extract_text_from_pdf
from jobs.services.job_matcher import match_resume_with_job
from jobs.serializers.job_match_serializer import JobMatchSerializer
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from jobs.models import Job
from jobs.serializers.job_serializer import JobSerializer
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters
from analytics.models import ResumeMatch
from django.shortcuts import get_object_or_404
from notifications.models import Notification


class JobListCreateView(generics.ListCreateAPIView):
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    filter_backends = [
        DjangoFilterBackend, 
        filters.SearchFilter, 
        filters.OrderingFilter,
    ]
    
    filterset_fields = [
        "status",
        "location",
    ]

    search_fields = [
        "company",
        "position",
        "location",
    ]

    ordering_fields = [
        "created_at",
        "applied_date",
        "company",
    ]

    ordering = ["-created_at"]

    def get_queryset(self):
        return Job.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        job = serializer.save(user=self.request.user)
    
        Notification.objects.create(
            user=self.request.user,
            job=job,
            title="New Job Added",
            message=f"{job.position} at {job.company} has been added to your job tracker.",
            notification_type="job_added",
        )

class JobDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Job.objects.filter(user=self.request.user)

class JobMatchHistoryView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        job_id = self.kwargs["job_id"]

        return ResumeMatch.objects.filter(
            user=self.request.user,
            job_id=job_id
        ).select_related(
            "resume",
            "job"
        ).order_by("-created_at")

    def list(self, request, *args, **kwargs):
        matches = self.get_queryset()

        data = []

        for match in matches:
            data.append({
                "id": match.id,
                "resume_id": match.resume_id,
                "resume_title": match.resume.title,

                "job_id": match.job_id,
                "position": match.job.position if match.job else None,
                "company": match.job.company if match.job else None,

                "match_score": match.match_score,
                "matched_skills": match.matched_skills,
                "missing_skills": match.missing_skills,
                "recommendations": match.recommendations,

                "created_at": match.created_at,
            })

        return Response(data)

class JobMatchView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = JobMatchSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        resume_id = serializer.validated_data["resume_id"]
        job_description = serializer.validated_data.get("job_description")
        job_id = serializer.validated_data.get("job_id")

        try:
            resume = Resume.objects.get(
                pk=resume_id,
                user=request.user
            )
        except Resume.DoesNotExist:
            return Response(
                {"error": "Resume not found."},
                status=404
            )

        # If job_id is provided, use saved job description
        if job_id:
            try:
                job = Job.objects.get(
                    pk=job_id,
                    user=request.user
                )
            except Job.DoesNotExist:
                return Response(
                    {"error": "Job not found."},
                    status=404
                )

            job_description = job.job_description

        if not job_description:
            return Response(
                {"error": "Job description is required."},
                status=400
            )

        resume_text = extract_text_from_pdf(
            resume.resume_file.path
        )

        result = match_resume_with_job(
            resume_text,
            job_description
        )

        ResumeMatch.objects.create(
            user=request.user,
            resume=resume,
            job=job if job_id else None,
            job_description=job_description,
            match_score=result.get("match_score", 0),
            matched_skills=result.get("matched_skills", []),
            missing_skills=result.get("missing_skills", []),
            recommendations=result.get("recommendations", []),
        )

        return Response(result)  