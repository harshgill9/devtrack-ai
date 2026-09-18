import { useRef, useState } from "react";
import { Camera, Mail, GitBranch, Globe } from "lucide-react";
import { updateUserProfile } from "../../services/profileService";

export default function ProfileHeader({ user, onUserUpdated }) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const fullName =
    `${user?.first_name || ""} ${user?.last_name || ""}`.trim();

  const displayName = fullName || user?.username || "User";

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("profile_picture", file);

      const updatedUser = await updateUserProfile(formData);

      onUserUpdated(updatedUser);
    } catch (error) {
      console.error("Profile Picture Upload Error:", error);

      if (error.response?.data) {
        console.error("Backend Error:", error.response.data);
      }

      alert("Failed to upload profile picture.");
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        {/* Profile Picture */}
        <div className="relative shrink-0">
          {user?.profile_picture ? (
            <img
              src={user.profile_picture}
              alt={displayName}
              className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md ring-2 ring-blue-100"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-4xl font-bold shadow-md">
              {displayName.charAt(0).toUpperCase()}
            </div>
          )}

          <button
            type="button"
            onClick={handleImageClick}
            disabled={uploading}
            className="absolute bottom-1 right-1 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-blue-700 transition disabled:opacity-50"
            title="Change profile picture"
          >
            <Camera size={18} />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        {/* Profile Information */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <h2 className="text-3xl font-bold text-gray-900">
              {displayName}
            </h2>

            <span className="inline-flex w-fit mx-auto md:mx-0 items-center px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
              Available for opportunities
            </span>
          </div>

          {user?.bio && (
            <p className="text-gray-600 mt-2 max-w-2xl leading-relaxed">
              {user.bio}
            </p>
          )}

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-sm text-gray-500">
            {user?.email && (
              <div className="flex items-center gap-1.5">
                <Mail size={16} />
                <span>{user.email}</span>
              </div>
            )}

            {user?.username && (
              <div className="text-gray-400">
                @{user.username}
              </div>
            )}
          </div>

          {/* Social Links */}
          <div className="flex justify-center md:justify-start gap-3 mt-4">
            {user?.github_username && (
              <a
                href={`https://github.com/${user.github_username}`}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
                title="GitHub"
              >
                <GitBranch size={18} />
              </a>
            )}

            {user?.linkedin_url && (
              <a
                href={user.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                title="LinkedIn"
              >
                LI
              </a>
            )}

            {user?.portfolio_url && (
              <a
                href={user.portfolio_url}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition"
                title="Portfolio"
              >
                <Globe size={18} />
              </a>
            )}
          </div>

          {uploading && (
            <p className="text-sm text-blue-600 mt-3">
              Uploading profile picture...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}