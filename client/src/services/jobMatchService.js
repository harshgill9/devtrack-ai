import api from "../api/axios";

export const matchResumeWithJob = async (
  resumeId,
  jobDescription,
  jobId = null
) => {
  const payload = {
    resume_id: resumeId,
    job_description: jobDescription,
  };

  if (jobId) {
    payload.job_id = jobId;
  }

  const response = await api.post(
    "/jobs/match/",
    payload
  );

  return response.data;
};

export const getJobMatchHistory = async (jobId) => {
  const response = await api.get(
    `/jobs/${jobId}/match-history/`
  );

  return response.data;
};