import { useEffect, useState } from "react";
import { FileText, ExternalLink } from "lucide-react";
import {
  getResumes,
  deleteResume,
  setDefaultResume,
} from "../../services/resumeService";

export default function ResumeList({ refreshKey = 0 }) {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [settingDefaultId, setSettingDefaultId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

    const handleDelete = async (id) => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this resume?"
      );

      if (!confirmed) return;

      try {
        setDeletingId(id);

        await deleteResume(id);

        setResumes((prev) =>
          prev.filter((resume) => resume.id !== id)
        );
      } catch (error) {
        console.error("Failed to delete resume:", error);
        alert("Failed to delete resume.");
      } finally {
        setDeletingId(null);
      }
    };

    const handleSetDefault = async (id) => {
      try {
        setSettingDefaultId(id);

        await setDefaultResume(id);

        setResumes((prev) =>
          prev.map((resume) => ({
            ...resume,
            is_default: resume.id === id,
          }))
        );
      } catch (error) {
        console.error("Failed to set default resume:", error);
        alert("Failed to set default resume.");
      } finally {
        setSettingDefaultId(null);
      }
    };

  useEffect(() => {
    const loadResumes = async () => {
      try {
        setLoading(true);

        const data = await getResumes();
        setResumes(data);
      } catch (error) {
        console.error("Failed to load resumes:", error);
      } finally {
        setLoading(false);
      }
    };

    loadResumes();
  }, [refreshKey]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-6">
        <p className="text-gray-500">Loading resumes...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-6">
      <h2 className="text-xl font-semibold mb-4">
        My Resumes
      </h2>

      {resumes.length === 0 ? (
        <p className="text-gray-500">
          No resumes uploaded yet.
        </p>
      ) : (
        <div className="space-y-3">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className="flex items-center justify-between gap-4 border rounded-lg p-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
                  <FileText size={22} />
                </div>

                <div className="min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {resume.title}
                  </p>

                  <p className="text-sm text-gray-500">
                    {resume.is_default ? "Default Resume" : "Resume"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">

                {resume.is_default ? (
                  <span className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                    Default
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSetDefault(resume.id)}
                    disabled={settingDefaultId === resume.id}
                    className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition disabled:opacity-50 cursor-pointer"
                  >
                    {settingDefaultId === resume.id
                      ? "Setting..."
                      : "Set Default"}
                  </button>
                )}

                {resume.resume_file && (
                <a
                    href={resume.resume_file}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    <ExternalLink size={16} />
                    View
                </a>
                )}

                <button
                type="button"
                onClick={() => handleDelete(resume.id)}
                disabled={deletingId === resume.id}
                className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition disabled:opacity-50 cursor-pointer"
                >
                {deletingId === resume.id ? "Deleting..." : "Delete"}
                </button>
            </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}