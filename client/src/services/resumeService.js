import api from "../api/axios";

export const getResumes = async () => {
  const response = await api.get("/resumes/");
  return response.data;
};

export const uploadResume = async (formData) => {
  const response = await api.post("/resumes/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const deleteResume = async (id) => {
  const response = await api.delete(`/resumes/${id}/`);
  return response.data;
};

export const setDefaultResume = async (id) => {
  const response = await api.post(`/resumes/${id}/set-default/`);
  return response.data;
};

export const extractResumeText = async (id) => {
  const response = await api.post(`/resumes/${id}/extract-text/`);
  return response.data;
};

export const analyzeResume = async (id) => {
  const response = await api.post(`/resumes/${id}/analyze/`);
  return response.data;
};