from decouple import config
from google import genai
import json


client = genai.Client(
    api_key=config("GEMINI_API_KEY")
)


def match_resume_with_job(resume_text, job_description):

    prompt = f"""
You are an expert ATS resume analyzer and technical recruiter.

Compare the following resume with the job description.

RESUME:
{resume_text}

JOB DESCRIPTION:
{job_description}

Return ONLY valid JSON.

Use exactly this structure:

{{
    "match_score": 0,
    "matched_skills": [],
    "missing_skills": [],
    "recommendations": [],
    "summary": ""
}}

Rules:

1. match_score must be an integer between 0 and 100.
2. matched_skills should contain skills found in both the resume and job description.
3. missing_skills should contain important skills from the job description that are missing from the resume.
4. recommendations should contain practical suggestions for improving the resume or skills.
5. summary should briefly explain why the resume matches or does not match the job.
6. Do not include markdown.
7. Do not include explanations outside the JSON.
"""

    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt,
    )

    text = response.text.strip()

    if text.startswith("```"):
        text = (
            text.replace("```json", "")
            .replace("```", "")
            .strip()
        )

    return json.loads(text)