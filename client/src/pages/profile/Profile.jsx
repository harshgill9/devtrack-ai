import { useEffect, useState } from "react";
import ProfileForm from "../../components/profile/ProfileForm";
import ProfileHeader from "../../components/profile/ProfileHeader";
import SocialLinksForm from "../../components/profile/SocialLinksForm";
import ProfileCompletion from "../../components/profile/ProfileCompletion";
import ResumeUpload from "../../components/resumes/ResumeUpload";
import ResumeList from "../../components/resumes/ResumeList";

import {
  getProfile,
  updateProfile,
  getCurrentUser,
  updateUserProfile,
} from "../../services/profileService";

export default function Profile({ onUserUpdated }) {
  const [profile, setProfile] = useState(null);
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingSocial, setSavingSocial] = useState(false);
  const [resumeRefreshKey, setResumeRefreshKey] = useState(0);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setError("");

        const [profileData, userData] = await Promise.all([
          getProfile(),
          getCurrentUser(),
        ]);

        setProfile(profileData);
        setUser(userData);
      } catch (err) {
        console.error("Profile Error:", err);
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleSave = async (formData) => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updatedProfile = await updateProfile(formData);

      setProfile(updatedProfile);
      setSuccess("Profile updated successfully.");

      setTimeout(() => {
        setSuccess("");
      }, 3000);
    } catch (err) {
      console.error("Profile Update Error:", err);

      if (err.response?.data) {
        console.error("Backend Error:", err.response.data);
      }

      setError("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleSocialSave = async (formData) => {
    try {
      setSavingSocial(true);
      setError("");
      setSuccess("");

      const updatedUser = await updateUserProfile(formData);

      setUser(updatedUser);
      onUserUpdated?.(updatedUser); 
      setSuccess("Social links updated successfully.");

      setTimeout(() => {
        setSuccess("");
      }, 3000);
    } catch (err) {
      console.error("Social Links Update Error:", err);

      if (err.response?.data) {
        console.error("Backend Error:", err.response.data);
      }

      setError("Failed to update social links.");
    } finally {
      setSavingSocial(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading profile...
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <p className="text-red-500">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">
        My Profile
      </h1>

      <p className="text-gray-500 mb-6">
        Manage your professional profile information.
      </p>

      {success && (
        <div className="mb-6 bg-green-100 text-green-700 px-4 py-3 rounded-lg">
          {success}
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-100 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <ProfileHeader
        user={user}
        onUserUpdated={(updatedUser) => {
          setUser(updatedUser);
          onUserUpdated?.(updatedUser);
        }}
      />

      <ProfileCompletion
        profile={profile}
        user={user}
      />

      <ProfileForm
        profile={profile}
        onSave={handleSave}
        saving={saving}
      />

      <ResumeUpload
        onUploaded={() => {
          setSuccess("Resume uploaded successfully.");
          setResumeRefreshKey((prev) => prev + 1);
        }}
      />

      <ResumeList refreshKey={resumeRefreshKey} />

      <SocialLinksForm
        user={user}
        onSave={handleSocialSave}
        saving={savingSocial}
      />
    </div>
  );
}