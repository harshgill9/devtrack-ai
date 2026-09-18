from decouple import config
from google import genai
import json


client = genai.Client(
    api_key=config("GEMINI_API_KEY")
)


def analyze_career(profile):
    prompt = f"""
You are a professional career advisor for software developers.

Analyze the following developer profile:

Headline: {profile.headline}
About: {profile.about}
Skills: {profile.skills}
Experience: {profile.experience}
Education: {profile.education}
City: {profile.city}
Country: {profile.country}

Return ONLY valid JSON with exactly these fields:

{{
    "career_level": "string",
    "strengths": ["string"],
    "skill_gaps": ["string"],
    "recommended_skills": ["string"],
    "learning_roadmap": [
        {{
            "step": "string",
            "topics": ["string"]
        }}
    ],
    "recommended_projects": ["string"],
    "career_paths": ["string"]
}}

Do not include markdown.
Do not include explanations outside the JSON.
"""

    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt,
    )

    text = response.text.strip()

    if text.startswith("```"):
        text = text.replace("```json", "").replace("```", "").strip()

    return json.loads(text)

def match_job(profile, job):
    prompt = f"""
You are an AI job matching assistant.

Compare the candidate profile with the job description.

CANDIDATE PROFILE
Headline: {profile.headline}
About: {profile.about}
Skills: {profile.skills}
Experience: {profile.experience}
Education: {profile.education}

JOB
Company: {job.company}
Position: {job.position}
Location: {job.location}
Description: {job.job_description}

Return ONLY valid JSON with exactly these fields:

{{
    "match_score": 0,
    "strong_skills": ["string"],
    "missing_skills": ["string"],
    "recommendation": "string",
    "reason": "string"
}}

Rules:
- match_score must be an integer from 0 to 100.
- strong_skills should contain skills the candidate has that match the job.
- missing_skills should contain important skills required by the job that the candidate appears to lack.
- recommendation should be a short recommendation such as "Strong Match - Apply", "Good Match - Apply", or "Low Match - Improve Skills First".
- reason should briefly explain the score.
- Do not include markdown.
- Do not include explanations outside the JSON.
"""

    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt,
    )

    text = response.text.strip()

    if text.startswith("```"):
        text = text.replace("```json", "").replace("```", "").strip()

    return json.loads(text)