import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  BriefcaseBusiness,
  Building2,
  MapPin,
  CalendarDays,
  Clock3,
  FileText,
  StickyNote,
  Pencil,
  CheckCircle2,
  CircleX,
} from "lucide-react";
import { getJob } from "../../services/jobService";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJob = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJob(id);
        setJob(data);
      } catch (err) {
        console.error("Failed to load job:", err);

        setError(
          err.response?.data?.detail ||
            "Failed to load job details."
        );
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  const getStatusStyles = (status) => {
    switch (status) {
      case "Applied":
        return {
          badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
          dot: "bg-emerald-500",
          icon: CheckCircle2,
        };

      case "Interview":
        return {
          badge: "border-amber-200 bg-amber-50 text-amber-700",
          dot: "bg-amber-500",
          icon: Clock3,
        };

      case "Offer":
        return {
          badge: "border-blue-200 bg-blue-50 text-blue-700",
          dot: "bg-blue-500",
          icon: CheckCircle2,
        };

      case "Rejected":
        return {
          badge: "border-red-200 bg-red-50 text-red-700",
          dot: "bg-red-500",
          icon: CircleX,
        };

      default:
        return {
          badge: "border-slate-200 bg-slate-50 text-slate-600",
          dot: "bg-slate-400",
          icon: Clock3,
        };
    }
  };

  if (loading) {
    return (
      <div className="w-full min-w-0 p-4 md:p-6 lg:p-8">
        <div className="mb-6 h-5 w-28 animate-pulse rounded bg-slate-200" />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-200" />

            <div className="flex-1">
              <div className="h-7 w-2/3 animate-pulse rounded bg-slate-200" />
              <div className="mt-3 h-4 w-1/3 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="h-72 animate-pulse rounded-2xl bg-slate-100" />
            <div className="h-48 animate-pulse rounded-2xl bg-slate-100" />
          </div>

          <div className="h-96 animate-pulse rounded-2xl bg-slate-100" />
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="w-full min-w-0 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <CircleX size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-red-800">
                  Unable to load job
                </h2>

                <p className="mt-1 text-sm text-red-600">
                  {error || "Job not found."}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/jobs")}
            type="button"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  const statusStyles = getStatusStyles(job.status);
  const StatusIcon = statusStyles.icon;

  return (
    <div className="w-full min-w-0 p-4 md:p-6 lg:p-8">
      {/* TOP NAVIGATION */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/jobs")}
          type="button"
          className="inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Jobs
        </button>
      </div>

      {/* PAGE HEADER */}
      <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-5 md:p-7">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
                <Building2 size={28} />
              </div>

              <div className="min-w-0">
                <p className="mb-1 text-sm font-medium text-blue-600">
                  Job Opportunity
                </p>

                <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                  {job.position || "Untitled Position"}
                </h1>

                <p className="mt-1 flex items-center gap-2 text-base font-medium text-slate-500">
                  <Building2 size={16} />
                  <span className="truncate">
                    {job.company || "Unknown Company"}
                  </span>
                </p>
              </div>
            </div>

            <div
              className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold ${statusStyles.badge}`}
            >
              <span
                className={`h-2 w-2 rounded-full ${statusStyles.dot}`}
              />

              <StatusIcon size={15} />

              {job.status || "Unknown"}
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* LEFT CONTENT */}
        <div className="min-w-0 space-y-6 lg:col-span-2">
          {/* JOB DESCRIPTION */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 md:px-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FileText size={19} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Job Description
                </h2>

                <p className="text-xs text-slate-400">
                  Role and responsibility details
                </p>
              </div>
            </div>

            <div className="px-5 py-6 md:px-6">
              {job.job_description ? (
                <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
                  {job.job_description}
                </p>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
                  <FileText
                    size={25}
                    className="mx-auto text-slate-300"
                  />

                  <p className="mt-2 text-sm font-medium text-slate-500">
                    No job description available.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* NOTES */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 md:px-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <StickyNote size={19} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Notes
                </h2>

                <p className="text-xs text-slate-400">
                  Your personal notes for this opportunity
                </p>
              </div>
            </div>

            <div className="px-5 py-6 md:px-6">
              {job.notes ? (
                <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
                  {job.notes}
                </p>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
                  <StickyNote
                    size={25}
                    className="mx-auto text-slate-300"
                  />

                  <p className="mt-2 text-sm font-medium text-slate-500">
                    No notes added.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="min-w-0 space-y-6">
          {/* JOB INFORMATION */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="font-bold text-slate-900">
                Job Information
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Important application details
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {/* COMPANY */}
              <div className="flex items-start gap-3 px-5 py-4">
                <Building2
                  size={18}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Company
                  </p>

                  <p className="mt-1 truncate text-sm font-semibold text-slate-800">
                    {job.company || "Not specified"}
                  </p>
                </div>
              </div>

              {/* POSITION */}
              <div className="flex items-start gap-3 px-5 py-4">
                <BriefcaseBusiness
                  size={18}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Position
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.position || "Not specified"}
                  </p>
                </div>
              </div>

              {/* LOCATION */}
              <div className="flex items-start gap-3 px-5 py-4">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.location || "Not specified"}
                  </p>
                </div>
              </div>

              {/* APPLIED DATE */}
              <div className="flex items-start gap-3 px-5 py-4">
                <CalendarDays
                  size={18}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Applied Date
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.applied_date || "Not specified"}
                  </p>
                </div>
              </div>

              {/* ADDED DATE */}
              <div className="flex items-start gap-3 px-5 py-4">
                <Clock3
                  size={18}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Added
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.created_at
                      ? new Date(
                          job.created_at
                        ).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>
              </div>
            </div>

            {/* JOB POSTING */}
            {job.job_url && (
              <div className="border-t border-slate-100 p-5">
                <a
                  href={job.job_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
                >
                  <ExternalLink size={17} />
                  Open Job Posting
                </a>
              </div>
            )}
          </div>

          {/* ACTIONS */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Pencil size={18} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Actions
                </h2>

                <p className="text-xs text-slate-400">
                  Manage this job
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                navigate("/jobs", {
                  state: {
                    editJobId: job.id,
                  },
                })
              }
              type="button"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-600 hover:shadow-md"
            >
              <Pencil size={17} />
              Edit Job
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}