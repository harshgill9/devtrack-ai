import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import {
  FileText,
  Eye,
  Trash2,
  Star,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Upload,
  Loader2,
  FileCheck2,
} from "lucide-react";

import ResumeUpload from "../../components/resumes/ResumeUpload";

import {
  getResumes,
  deleteResume,
  setDefaultResume,
  analyzeResume,
} from "../../services/resumeService";

export default function Resumes() {
  const [resumes, setResumes] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {
    try {
      const data = await getResumes();
      setResumes(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load resumes");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resume?"
    );

    if (!confirmDelete) return;

    try {
      await deleteResume(id);

      toast.success("Resume deleted successfully");

      if (analysis) {
        setAnalysis(null);
      }

      await loadResumes();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete resume");
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await setDefaultResume(id);

      toast.success("Default resume updated");

      await loadResumes();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update default resume");
    }
  };

  const handleAnalyze = async (id) => {
    try {
      setAnalyzing(true);
      setAnalysis(null);

      const result = await analyzeResume(id);

      setAnalysis(result);

      toast.success("Resume analyzed successfully");
    } catch (error) {
      console.error(error);

      if (error.response?.data) {
        console.error("Backend Error:", error.response.data);
      }

      toast.error("Resume analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
                <FileText className="w-6 h-6 text-white" />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  My Resumes
                </h1>

                <p className="text-sm text-slate-500">
                  Manage, analyze and optimize your resumes.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-blue-600" />

                <span className="text-sm font-semibold text-slate-700">
                  {resumes.length}
                </span>

                <span className="text-sm text-slate-500">
                  {resumes.length === 1 ? "Resume" : "Resumes"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= UPLOAD ================= */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-8">
          <div className="px-5 sm:px-6 py-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Upload className="w-5 h-5 text-blue-600" />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Upload New Resume
                </h2>

                <p className="text-sm text-slate-500">
                  Add a resume to your profile for AI analysis and job matching.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <ResumeUpload onUploaded={loadResumes} />
          </div>
        </div>

        {/* ================= ANALYZING ================= */}
        {analyzing && (
          <div className="bg-white border border-blue-100 rounded-2xl shadow-sm p-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Analyzing your resume
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Our AI is checking your resume for ATS compatibility,
                  skills and improvements.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ================= AI ANALYSIS ================= */}
        {analysis && !analyzing && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-8">

            {/* Analysis Header */}
            <div className="px-5 sm:px-6 py-5 border-b border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-purple-600" />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      AI Resume Analysis
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                      {analysis.title || "Resume Analysis"}
                    </p>
                  </div>
                </div>

                {/* ATS Score */}
                <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                      ATS Score
                    </p>

                    <p className="text-3xl font-bold text-blue-600">
                      {analysis.ats_score ?? 0}
                      <span className="text-base text-slate-400">
                        /100
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Analysis Content */}
            <div className="p-5 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                {/* Found Skills */}
                <div className="border border-green-100 bg-green-50/40 rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Found Skills
                      </h3>

                      <p className="text-xs text-slate-500">
                        Skills detected in your resume
                      </p>
                    </div>
                  </div>

                  {analysis.found_skills?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {analysis.found_skills.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1.5 bg-white border border-green-200 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">
                      No matching skills found.
                    </p>
                  )}
                </div>

                {/* Missing Skills */}
                <div className="border border-red-100 bg-red-50/40 rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-red-100 flex items-center justify-center">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Missing Skills
                      </h3>

                      <p className="text-xs text-slate-500">
                        Skills you may want to add
                      </p>
                    </div>
                  </div>

                  {analysis.missing_skills?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {analysis.missing_skills.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1.5 bg-white border border-red-200 text-red-700 px-3 py-1.5 rounded-lg text-sm font-medium"
                        >
                          <AlertCircle className="w-3.5 h-3.5" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">
                      No missing skills detected.
                    </p>
                  )}
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ================= RESUME LIST ================= */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Your Resumes
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Choose a resume to analyze or set as your default.
            </p>
          </div>
        </div>

        {resumes.length === 0 ? (
          /* ================= EMPTY STATE ================= */
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-10 sm:p-14 text-center">

            <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>

            <h3 className="text-lg font-semibold text-slate-900">
              No resumes uploaded yet
            </h3>

            <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
              Upload your first resume to start analyzing your skills and
              improving your job applications.
            </p>
          </div>
        ) : (
          /* ================= RESUME CARDS ================= */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="group bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden"
              >

                {/* Card Top */}
                <div className="p-5">

                  <div className="flex items-start justify-between gap-4">

                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-blue-600" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 truncate">
                          {resume.title || "Untitled Resume"}
                        </h3>

                        <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
                          <CalendarDays className="w-3.5 h-3.5" />

                          {resume.uploaded_at
                            ? new Date(
                                resume.uploaded_at
                              ).toLocaleDateString()
                            : "Date unavailable"}
                        </div>
                      </div>
                    </div>

                    {/* Status */}
                    {resume.is_default && (
                      <span className="shrink-0 inline-flex items-center gap-1 bg-green-50 border border-green-200 text-green-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                        <Star className="w-3 h-3 fill-current" />
                        Default
                      </span>
                    )}
                  </div>

                  {/* File Preview */}
                  <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-slate-400" />

                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-700 truncate">
                          Resume Document
                        </p>

                        <p className="text-xs text-slate-400">
                          PDF / Document
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-5 py-4 bg-slate-50 border-t border-slate-100">

                  <div className="flex flex-wrap gap-2">

                    {/* View */}
                    {resume.resume_file && (
                      <a
                        href={resume.resume_file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-100 transition"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </a>
                    )}

                    {/* Set Default */}
                    {!resume.is_default && (
                      <button
                        type="button"
                        onClick={() => handleSetDefault(resume.id)}
                        className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-2 bg-white border border-green-200 text-green-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-green-50 transition cursor-pointer"
                      >
                        <Star className="w-4 h-4" />
                        Default
                      </button>
                    )}

                    {/* Analyze */}
                    <button
                      type="button"
                      onClick={() => handleAnalyze(resume.id)}
                      disabled={analyzing}
                      className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-2 bg-purple-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition disabled:opacity-50 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      Analyze
                    </button>

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => handleDelete(resume.id)}
                      className="inline-flex items-center justify-center gap-2 bg-white border border-red-200 text-red-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-50 transition cursor-pointer"
                      title="Delete Resume"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
