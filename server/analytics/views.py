from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from django.db.models import Avg

from jobs.models import Job
from analytics.models import ResumeMatch


class AnalyticsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        # User ke jobs
        jobs = Job.objects.filter(user=user)

        # User ke resume matches
        matches = ResumeMatch.objects.filter(user=user)

        # Total jobs
        total_jobs = jobs.count()

        # Total resume matches
        resume_matches = matches.count()

        # Average match score
        average_match_score = matches.aggregate(
            average=Avg("match_score")
        )["average"]

        if average_match_score is None:
            average_match_score = 0
        else:
            average_match_score = round(average_match_score, 2)

        # Job status counts
        status_counts = {
            "Applied": jobs.filter(status="Applied").count(),
            "Interview": jobs.filter(status="Interview").count(),
            "Offer": jobs.filter(status="Offer").count(),
            "Rejected": jobs.filter(status="Rejected").count(),
        }

        # Resume match score distribution
        match_score_distribution = {
            "Excellent": matches.filter(match_score__gte=80).count(),
            "Good": matches.filter(
                match_score__gte=60,
                match_score__lt=80
            ).count(),
            "Average": matches.filter(
                match_score__gte=40,
                match_score__lt=60
            ).count(),
            "Low": matches.filter(match_score__lt=40).count(),
        }

        # Top matched skills
        skill_counts = {}

        for match in matches:
            for skill in match.matched_skills or []:
                skill = str(skill).strip()

                if skill:
                    skill_counts[skill] = skill_counts.get(skill, 0) + 1

        top_matched_skills = sorted(
            [
                {
                    "skill": skill,
                    "count": count,
                }
                for skill, count in skill_counts.items()
            ],
            key=lambda item: item["count"],
            reverse=True,
        )[:10]

        # Recent resume matches
        recent_matches = matches.select_related(
            "resume",
            "job"
        ).order_by("-created_at")[:10]

        # Best resume match
        best_match = matches.select_related(
            "resume",
            "job"
        ).order_by("-match_score").first()

        best_match_data = None

        if best_match:
            best_match_data = {
                "id": best_match.id,
                "resume_title": best_match.resume.title,
                "job_id": best_match.job_id,
                "position": best_match.job.position if best_match.job else None,
                "company": best_match.job.company if best_match.job else None,
                "match_score": best_match.match_score,
                "created_at": best_match.created_at,
            }

        recent_matches_data = []

        for match in recent_matches:
            recent_matches_data.append({
                "id": match.id,

                # Resume information
                "resume_id": match.resume_id,
                "resume_title": match.resume.title,

                # Job information
                "job_id": match.job_id,
                "job_title": match.job.position if match.job else None,
                "company": match.job.company if match.job else None,

                # Match information
                "match_score": match.match_score,
                "matched_skills": match.matched_skills,
                "missing_skills": match.missing_skills,
                "recommendations": match.recommendations,

                # Date
                "created_at": match.created_at,
            })

        return Response({
            "total_jobs": total_jobs,
            "resume_matches": resume_matches,
            "average_match_score": average_match_score,
            "status_counts": status_counts,
            "match_score_distribution": match_score_distribution,
            "top_matched_skills": top_matched_skills,
            "recent_matches": recent_matches_data,
            "best_match": best_match_data,
        })