import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

import {
  createJob,
  updateJob,
} from "../../services/jobService";

import {
  Building2,
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Link2,
  FileText,
  StickyNote,
  Save,
  X,
  Plus,
  Pencil,
} from "lucide-react";

const initialState = {
  company: "",
  position: "",
  location: "",
  status: "Applied",
  applied_date: new Date().toISOString().split("T")[0],
  job_url: "",
  job_description: "",
  notes: "",
};

export default function JobForm({
  onJobAdded,
  editingJob,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingJob) {
      setFormData({
        company: editingJob.company || "",
        position: editingJob.position || "",
        location: editingJob.location || "",
        status: editingJob.status || "Applied",
        applied_date:
          editingJob.applied_date ||
          new Date().toISOString().split("T")[0],
        job_url: editingJob.job_url || "",
        job_description: editingJob.job_description || "",
        notes: editingJob.notes || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [editingJob]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingJob) {
        await updateJob(editingJob.id, formData);
        toast.success("Job updated successfully");
      } else {
        await createJob(formData);
        toast.success("Job added successfully");
      }

      setFormData(initialState);

      if (onJobAdded) {
        onJobAdded();
      }

      if (onCancelEdit) {
        onCancelEdit();
      }
    } catch (error) {
      console.error(error);
      console.error("Backend Error:", error.response?.data);

      toast.error("Something went wrong");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Header */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white px-5 py-5 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              {editingJob ? (
                <Pencil size={21} />
              ) : (
                <Plus size={21} />
              )}
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                {editingJob ? "Edit Job" : "Add New Job"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {editingJob
                  ? "Update the details of your job application."
                  : "Add a new job opportunity to track your application."}
              </p>
            </div>
          </div>

          {editingJob && onCancelEdit && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              title="Cancel editing"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Form Body */}
      <div className="space-y-7 p-5 sm:p-6">
        {/* Basic Information */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <BriefcaseBusiness size={16} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Job Information
              </h3>
              <p className="text-xs text-slate-500">
                Basic details about the opportunity
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Company */}
            <div>
              <label
                htmlFor="company"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Company
              </label>

              <div className="relative">
                <Building2
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. TCS, Infosys, Google"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />
              </div>
            </div>

            {/* Position */}
            <div>
              <label
                htmlFor="position"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Job Position
              </label>

              <div className="relative">
                <BriefcaseBusiness
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="position"
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="e.g. Full Stack Developer"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Location
              </label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Delhi / Remote"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="status"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Application Status
              </label>

              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Applied Date */}
            <div>
              <label
                htmlFor="applied_date"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Applied Date
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="applied_date"
                  type="date"
                  name="applied_date"
                  value={formData.applied_date}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />
              </div>
            </div>

            {/* Job URL */}
            <div>
              <label
                htmlFor="job_url"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Job URL
              </label>

              <div className="relative">
                <Link2
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="job_url"
                  type="url"
                  name="job_url"
                  value={formData.job_url}
                  onChange={handleChange}
                  placeholder="https://www.linkedin.com/jobs/..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Job Description */}
        <div className="border-t border-slate-100 pt-7">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <FileText size={16} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Job Description
              </h3>
              <p className="text-xs text-slate-500">
                Add the job description for AI resume matching
              </p>
            </div>
          </div>

          <textarea
            id="job_description"
            name="job_description"
            value={formData.job_description}
            onChange={handleChange}
            rows="8"
            placeholder="Paste the job description here..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
          />

          <div className="mt-2 flex items-start gap-2 text-xs text-slate-500">
            <SparklesIcon />
            <p>
              Save the job description here so it can be automatically used
              when matching your resume.
            </p>
          </div>
        </div>

        {/* Notes */}
        <div className="border-t border-slate-100 pt-7">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <StickyNote size={16} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Notes
              </h3>
              <p className="text-xs text-slate-500">
                Keep your personal notes about this application
              </p>
            </div>
          </div>

          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="4"
            placeholder="e.g. HR contacted me, interview scheduled, follow-up needed..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
          {editingJob && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <X size={17} />
              Cancel
            </button>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            <Save size={17} />
            {editingJob ? "Update Job" : "Add Job"}
          </button>
        </div>
      </div>
    </form>
  );
}

function SparklesIcon() {
  return (
    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-500">
      ✦
    </span>
  );
}