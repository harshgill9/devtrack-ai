import api from "../api/axios";

export const getProfile = async () => {
  const { data } = await api.get("/profile/");
  return data;
};

export const updateProfile = async (profileData) => {
  const { data } = await api.put("/profile/", profileData);
  return data;
};

export const getCurrentUser = async () => {
  const { data } = await api.get("/auth/me/");
  return data;
};

export const updateUserProfile = async (profileData) => {
  const { data } = await api.patch("/auth/me/", profileData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

export const changePassword = async (passwordData) => {
  const { data } = await api.put("/auth/change-password/", passwordData);
  return data;
};