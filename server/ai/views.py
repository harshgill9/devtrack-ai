from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from profiles.models import Profile
from jobs.models import Job
from ai.services import analyze_career, match_job


class CareerAnalysisView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            profile = Profile.objects.get(user=request.user)

            result = analyze_career(profile)

            return Response(
                result,
                status=status.HTTP_200_OK
            )

        except Profile.DoesNotExist:
            return Response(
                {"error": "Profile not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        except Exception as e:
            print("AI Career Analysis Error:", e)

            return Response(
                {"error": "Failed to generate career analysis."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

class JobCareerMatchView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, job_id):
        try:
            profile = Profile.objects.get(user=request.user)
        except Profile.DoesNotExist:
            return Response(
                {"error": "Profile not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        try:
            job = Job.objects.get(
                id=job_id,
                user=request.user
            )
        except Job.DoesNotExist:
            return Response(
                {"error": "Job not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if not job.job_description:
            return Response(
                {"error": "This job does not have a job description."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            result = match_job(profile, job)

            return Response(
                result,
                status=status.HTTP_200_OK
            )

        except Exception as e:
            print("AI Job Match Error:", e)

            return Response(
                {"error": "Failed to generate job match."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )