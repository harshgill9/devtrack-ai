import api from "../api/axios";

export const getCareerAnalysis = async () => {
  const { data } = await api.post("/ai/career-analysis/");
  return data;
};

