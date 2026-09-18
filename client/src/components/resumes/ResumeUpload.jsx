import { useState } from "react";
import { toast } from "react-hot-toast";
import { uploadResume } from "../../services/resumeService";

export default function ResumeUpload({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please select a resume");
      return;
    }

    if (file.type !== "application/pdf") {
      toast.error("Only PDF resumes are allowed");
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Resume must be smaller than 5 MB");
      return;
    }

    const formData = new FormData();
    formData.append("title", file.name.replace(".pdf", ""));
    formData.append("resume_file", file);

    try {
      setLoading(true);

      await uploadResume(formData);

      toast.success("Resume uploaded successfully");

      setFile(null);

      if (onUploaded) {
        onUploaded();
      }
    } catch (error) {
      console.error(error);
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-lg p-6 mb-6"
    >
      <h2 className="text-xl font-semibold mb-4">
        Upload Resume
      </h2>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-4"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
      >
        {loading ? "Uploading..." : "Upload Resume"}
      </button>
    </form>
  );
}