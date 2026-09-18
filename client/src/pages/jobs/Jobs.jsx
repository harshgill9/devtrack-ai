import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  matchResumeWithJob,
  getJobMatchHistory,
} from "../../services/jobMatchService";

import {
  getJobs,
  deleteJob,
  updateJob,
} from "../../services/jobService";
import {
  Eye,
  Pencil,
  Sparkles,
  History,
  Trash2,
  Search,
  X,
  MapPin,
  Building2,
  BriefcaseBusiness,
} from "lucide-react";

import { getResumes } from "../../services/resumeService";

import JobForm from "../../components/jobs/JobForm";
import ApplicationPipeline from "../../components/jobs/ApplicationPipeline";

export default function Jobs() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // -----------------------------
  // Jobs
  // -----------------------------
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");

  // -----------------------------
  // Search
  // -----------------------------
  const [search, setSearch] = useState("");

  // -----------------------------
  // Resumes / Match
  // -----------------------------
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState("");

  const [matchJob, setMatchJob] = useState(null);
  const [matchDescription, setMatchDescription] = useState("");
  const [matchResult, setMatchResult] = useState(null);
  const [matchLoading, setMatchLoading] = useState(false);

  // -----------------------------
  // Match History
  // -----------------------------
  const [historyJob, setHistoryJob] = useState(null);
  const [matchHistory, setMatchHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  // =========================================================
  // LOAD SEARCH FROM URL
  // =========================================================
  useEffect(() => {
    const searchQuery = searchParams.get("search") || "";
    setSearch(searchQuery);
  }, [searchParams]);

  // =========================================================
  // LOAD JOBS + RESUMES
  // =========================================================
  useEffect(() => {
    loadJobs();
    loadResumes();
  }, []);

  const loadJobs = async () => {
    try {
      const data = await getJobs();

      // Handles both:
      // [ ...jobs ]
      // and { results: [ ...jobs ] }
      if (Array.isArray(data)) {
        setJobs(data);
      } else if (Array.isArray(data?.results)) {
        setJobs(data.results);
      } else {
        setJobs([]);
      }
    } catch (error) {
      console.error("Failed to load jobs:", error);
      setJobs([]);
    }
  };

  const loadResumes = async () => {
    try {
      const data = await getResumes();

      if (Array.isArray(data)) {
        setResumes(data);
      } else if (Array.isArray(data?.results)) {
        setResumes(data.results);
      } else {
        setResumes([]);
      }
    } catch (error) {
      console.error("Failed to load resumes:", error);
      setResumes([]);
    }
  };

  // =========================================================
  // SEARCH HANDLER
  // =========================================================
  const handleSearchChange = (e) => {
    const value = e.target.value;

    setSearch(value);

    if (value.trim()) {
      setSearchParams({ search: value.trim() });
    } else {
      setSearchParams({});
    }
  };

  const clearSearch = () => {
    setSearch("");
    setSearchParams({});
  };

  // =========================================================
  // SEARCH + STATUS FILTER
  // =========================================================
  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return jobs.filter((job) => {
      const company = job?.company?.toLowerCase() || "";
      const position = job?.position?.toLowerCase() || "";
      const location = job?.location?.toLowerCase() || "";
      const status = job?.status || "";

      const matchesSearch =
        !query ||
        company.includes(query) ||
        position.includes(query) ||
        location.includes(query);

      const matchesStatus =
        statusFilter === "All" || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [jobs, search, statusFilter]);

  const isSearching = search.trim().length > 0;

  // =========================================================
  // DELETE JOB
  // =========================================================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      await deleteJob(id);
      await loadJobs();
    } catch (error) {
      console.error("Delete job error:", error);
      alert("Failed to delete job.");
    }
  };

  // =========================================================
  // EDIT JOB
  // =========================================================
  const handleEdit = (job) => {
    setEditingJob(job);

    // If user starts editing while searching,
    // clear search so the form becomes visible.
    if (isSearching) {
      clearSearch();
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // STATUS CHANGE
  // =========================================================
  const handleStatusChange = async (job, newStatus) => {
    try {
      const updatedJob = await updateJob(job.id, {
        ...job,
        status: newStatus,
      });

      setJobs((currentJobs) =>
        currentJobs.map((item) =>
          item.id === job.id ? updatedJob : item
        )
      );
    } catch (error) {
      console.error("Failed to update job status:", error);
      alert("Failed to update job status.");
    }
  };

  // =========================================================
  // OPEN MATCH MODAL
  // =========================================================
  const openMatchModal = (job) => {
    setMatchJob(job);
    setMatchDescription(job?.job_description || "");
    setMatchResult(null);

    const defaultResume = resumes.find(
      (resume) => resume?.is_default
    );

    setSelectedResumeId(
      defaultResume ? String(defaultResume.id) : ""
    );
  };

  // =========================================================
  // MATCH RESUME
  // =========================================================
  const handleMatch = async () => {
    if (!matchJob) return;

    if (!selectedResumeId) {
      alert("Please select a resume.");
      return;
    }

    if (!matchDescription.trim()) {
      alert("Please enter job description.");
      return;
    }

    try {
      setMatchLoading(true);

      const result = await matchResumeWithJob(
        selectedResumeId,
        matchDescription,
        matchJob.id
      );

      setMatchResult(result);
    } catch (error) {
      console.error("Job matching error:", error);
      alert("Job matching failed.");
    } finally {
      setMatchLoading(false);
    }
  };

  // =========================================================
  // MATCH HISTORY
  // =========================================================
  const handleMatchHistory = async (job) => {
    try {
      setHistoryJob(job);
      setMatchHistory([]);
      setHistoryLoading(true);

      const data = await getJobMatchHistory(job.id);

      if (Array.isArray(data)) {
        setMatchHistory(data);
      } else if (Array.isArray(data?.results)) {
        setMatchHistory(data.results);
      } else {
        setMatchHistory([]);
      }
    } catch (error) {
      console.error("Match History Error:", error);
      alert("Failed to load match history.");
    } finally {
      setHistoryLoading(false);
    }
  };

  // =========================================================
  // BEST MATCH
  // =========================================================
  const bestMatchId =
    matchHistory.length > 0
      ? matchHistory.reduce((best, current) =>
          Number(current?.match_score || 0) >
          Number(best?.match_score || 0)
            ? current
            : best
        ).id
      : null;

  // =========================================================
  // JOB TABLE
  // =========================================================
  const renderJobTable = () => {
    const getStatusStyles = (status) => {
      switch (status) {
        case "Applied":
          return "bg-emerald-50 text-emerald-700 border-emerald-200";
        case "Interview":
          return "bg-amber-50 text-amber-700 border-amber-200";
        case "Offer":
          return "bg-blue-50 text-blue-700 border-blue-200";
        case "Rejected":
          return "bg-red-50 text-red-700 border-red-200";
        default:
          return "bg-slate-50 text-slate-600 border-slate-200";
      }
    };

    const getStatusDot = (status) => {
      switch (status) {
        case "Applied":
          return "bg-emerald-500";
        case "Interview":
          return "bg-amber-500";
        case "Offer":
          return "bg-blue-500";
        case "Rejected":
          return "bg-red-500";
        default:
          return "bg-slate-400";
      }
    };

    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* SEARCH RESULT HEADER */}
        {isSearching && (
          <div className="flex flex-col gap-4 border-b border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <Search size={18} />
                </div>

                <h2 className="text-lg font-bold text-slate-900">
                  Search Results
                </h2>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                Showing jobs matching{" "}
                <span className="font-semibold text-blue-600">
                  "{search}"
                </span>
              </p>
            </div>

            <button
              onClick={clearSearch}
              type="button"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <X size={16} />
              Clear Search
            </button>
          </div>
        )}

        {filteredJobs.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <table className="w-full table-fixed">
              {/* TABLE HEADER */}
              <thead className="border-b border-slate-200 bg-slate-50/80 ">
                <tr>
                  <th className="w-[18%] px-4 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Company
                  </th>

                  <th className="w-[20%] px-4 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Position
                  </th>

                  <th className="w-[17%] px-4 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Location
                  </th>

                  <th className="w-[20%] px-4 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Status
                  </th>

                  <th className="w-[32%] px-4 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {filteredJobs.map((job) => (
                  <tr
                    key={job.id}
                    className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/70"
                  >
                    {/* COMPANY */}
                    <td className="w-[18%] px-4 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Building2 size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-700">
                            {job.company || "-"}
                          </p>

                          <p className="mt-0.5 text-xs text-slate-400">
                            Job #{job.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* POSITION */}
                    <td className="w-[30%] px-5 py-5">
                      <div className="flex items-center gap-2">
                        <BriefcaseBusiness
                          size={16}
                          className="shrink-0 text-slate-400"
                        />

                        <p className="font-medium text-slate-700">
                          {job.position || "-"}
                        </p>
                      </div>
                    </td>

                    {/* LOCATION */}
                    <td className="w-[25%] px-5 py-5">
                      <div className="flex items-center gap-2">
                        <MapPin
                          size={16}
                          className="shrink-0 text-slate-400"
                        />

                        <p className="text-sm text-slate-500">
                          {job.location || "-"}
                        </p>
                      </div>
                    </td>

                    {/* STATUS */}
                    <td className="w-[20%] px-5 py-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyles(
                          job.status
                        )}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${getStatusDot(
                            job.status
                          )}`}
                        />

                        {job.status || "Unknown"}
                      </span>
                    </td>
                    
                    {/* ACTIONS */}
                    <td className="w-[15%] px-5 py-5">
                      <div className="flex items-center justify-center gap-2">

                        {/* VIEW */}
                        <div className="group relative">
                          <button
                            onClick={() => navigate(`/jobs/${job.id}`)}
                            type="button"
                            aria-label="View Details"
                            className="
                              inline-flex h-9 w-9 items-center justify-center
                              rounded-lg border border-blue-200
                              bg-blue-50 text-blue-700
                              transition hover:border-blue-300 hover:bg-blue-100
                              cursor-pointer
                            "
                          >
                            <Eye size={15} />
                          </button>

                          <span className="
                            pointer-events-none absolute bottom-full left-1/2 z-50 mb-2
                            -translate-x-1/2 whitespace-nowrap rounded-md
                            bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium
                            text-white opacity-0 shadow-lg transition-opacity
                            duration-200 group-hover:opacity-100
                          ">
                            View Details
                          </span>
                        </div>

                        {/* EDIT */}
                        <div className="group relative">
                          <button
                            onClick={() => handleEdit(job)}
                            type="button"
                            aria-label="Edit Job"
                            className="
                              inline-flex h-9 w-9 items-center justify-center
                              rounded-lg border border-amber-200
                              bg-amber-50 text-amber-700
                              transition hover:border-amber-300 hover:bg-amber-100
                              cursor-pointer
                            "
                          >
                            <Pencil size={15} />
                          </button>

                          <span className="
                            pointer-events-none absolute bottom-full left-1/2 z-50 mb-2
                            -translate-x-1/2 whitespace-nowrap rounded-md
                            bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium
                            text-white opacity-0 shadow-lg transition-opacity
                            duration-200 group-hover:opacity-100
                          ">
                            Edit Job
                          </span>
                        </div>

                        {/* MATCH */}
                        <div className="group relative">
                          <button
                            onClick={() => openMatchModal(job)}
                            type="button"
                            aria-label="Match Resume"
                            className="
                              inline-flex h-9 w-9 items-center justify-center
                              rounded-lg border border-purple-200
                              bg-purple-50 text-purple-700
                              transition hover:border-purple-300 hover:bg-purple-100
                              cursor-pointer
                            "
                          >
                            <Sparkles size={15} />
                          </button>

                          <span className="
                            pointer-events-none absolute bottom-full left-1/2 z-50 mb-2
                            -translate-x-1/2 whitespace-nowrap rounded-md
                            bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium
                            text-white opacity-0 shadow-lg transition-opacity
                            duration-200 group-hover:opacity-100
                          ">
                            Match Resume
                          </span>
                        </div>

                        {/* HISTORY */}
                        <div className="group relative">
                          <button
                            onClick={() => handleMatchHistory(job)}
                            type="button"
                            aria-label="Match History"
                            className="
                              inline-flex h-9 w-9 items-center justify-center
                              rounded-lg border border-indigo-200
                              bg-indigo-50 text-indigo-700
                              transition hover:border-indigo-300 hover:bg-indigo-100
                              cursor-pointer
                            "
                          >
                            <History size={15} />
                          </button>

                          <span className="
                            pointer-events-none absolute bottom-full left-1/2 z-50 mb-2
                            -translate-x-1/2 whitespace-nowrap rounded-md
                            bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium
                            text-white opacity-0 shadow-lg transition-opacity
                            duration-200 group-hover:opacity-100
                          ">
                            Match History
                          </span>
                        </div>

                        {/* DELETE */}
                        <div className="group relative">
                          <button
                            onClick={() => handleDelete(job.id)}
                            type="button"
                            aria-label="Delete Job"
                            className="
                              inline-flex h-9 w-9 items-center justify-center
                              rounded-lg border border-red-200
                              bg-red-50 text-red-600
                              transition hover:border-red-300 hover:bg-red-100
                              cursor-pointer
                            "
                          >
                            <Trash2 size={15} />
                          </button>

                          <span className="
                            pointer-events-none absolute bottom-full left-1/2 z-50 mb-2
                            -translate-x-1/2 whitespace-nowrap rounded-md
                            bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium
                            text-white opacity-0 shadow-lg transition-opacity
                            duration-200 group-hover:opacity-100
                          ">
                            Delete Job
                          </span>
                        </div>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              {isSearching ? (
                <Search size={28} />
              ) : (
                <BriefcaseBusiness size={28} />
              )}
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              {isSearching
                ? `No jobs found for "${search}"`
                : "No Jobs Found"}
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
              {isSearching
                ? "Try a different company, position, or location."
                : "Start tracking your career opportunities by adding your first job."}
            </p>

            {isSearching && (
              <button
                onClick={clearSearch}
                type="button"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
              >
                <X size={16} />
                Show All Jobs
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-6 md:p-8">
      {/* PAGE HEADER */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div>
            <p className="text-sm font-medium text-blue-600 mb-2">
              Career Management
            </p>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
              Job Management
            </h1>

            <p className="text-gray-500 mt-2 max-w-2xl">
              Track your applications, manage opportunities, and match your
              resumes with the right jobs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
              <p className="text-xs text-gray-500">
                Total Jobs
              </p>
              <p className="text-xl font-bold text-gray-900 mt-0.5">
                {jobs.length}
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
              <p className="text-xs text-gray-500">
                Showing
              </p>
              <p className="text-xl font-bold text-blue-600 mt-0.5">
                {filteredJobs.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH + FILTER TOOLBAR */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

          {/* SEARCH */}
          <div className="relative min-w-0 flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <Search size={19} className="text-slate-400" />
            </div>

            <input
              type="text"
              placeholder="Search by company, position or location..."
              value={search}
              onChange={handleSearchChange}
              className="
                h-12 w-full rounded-xl border border-slate-200
                bg-slate-50 pl-11 pr-11 text-sm text-slate-900
                placeholder:text-slate-400 transition-all
                focus:border-blue-500 focus:bg-white focus:outline-none
                focus:ring-4 focus:ring-blue-500/10
              "
            />

            {search && (
              <button
                onClick={clearSearch}
                type="button"
                title="Clear search"
                aria-label="Clear search"
                className="
                  absolute right-3 top-1/2 flex h-7 w-7
                  -translate-y-1/2 items-center justify-center
                  rounded-lg text-slate-400 transition
                  hover:bg-slate-200 hover:text-slate-700
                "
              >
                <X size={16} />
              </button>
            )}
          </div>
          
          {/* STATUS FILTER */}
          <div className="w-full lg:w-56">
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="
                  h-12 w-full cursor-pointer appearance-none
                  rounded-xl border border-slate-200
                  bg-slate-50 px-4 pr-10 text-sm font-medium
                  text-slate-700 transition-all
                  focus:border-blue-500 focus:bg-white
                  focus:outline-none focus:ring-4 focus:ring-blue-500/10
                "
              >
                <option value="All">All Status</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
          
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                <svg
                  className="h-4 w-4 text-slate-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
          
        {/* ACTIVE FILTERS */}
        {(isSearching || statusFilter !== "All") && (
          <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-400">
                {filteredJobs.length}{" "}
                {filteredJobs.length === 1 ? "job" : "jobs"} found
              </span>
        
              {isSearching && (
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                  <Search size={12} className="shrink-0" />
                  <span className="max-w-[220px] truncate">
                    "{search}"
                  </span>
                </span>
              )}

              {statusFilter !== "All" && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  {statusFilter}
                </span>
              )}
            </div>
            
            <button
              onClick={() => {
                clearSearch();
                setStatusFilter("All");
              }}
              type="button"
              className="
                inline-flex w-fit items-center gap-1.5
                text-xs font-semibold text-slate-500
                transition hover:text-blue-600
              "
            >
              <X size={14} />
              Clear filters
            </button>
          </div>
        )}
      </div>
      
      {/* =====================================================
          SEARCH MODE
          ONLY SEARCH RESULTS
          ===================================================== */}
      {isSearching ? (
        <div className="mb-6">
          {renderJobTable()}
        </div>
      ) : (
        <>
          {/* ADD NEW JOB */}
          <JobForm
            onJobAdded={loadJobs}
            editingJob={editingJob}
            onCancelEdit={() => setEditingJob(null)}
          />

          {/* APPLICATION PIPELINE */}
          <ApplicationPipeline
            jobs={jobs}
            onStatusChange={handleStatusChange}
          />

          {/* ALL JOBS */}
          <div className="mt-6">
            {renderJobTable()}
          </div>
        </>
      )}

     {/*========== MATCH RESUME MODAL ==========*/}
      {matchJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
      
            {/* HEADER */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 border border-purple-100">
                  <Sparkles size={19} className="text-purple-600" />
                </div>
      
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    Match Resume
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    Check how well your resume matches this job
                  </p>
                </div>
              </div>
      
              <button
                onClick={() => {
                  setMatchJob(null);
                  setMatchResult(null);
                }}
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer transition"
                title="Close"
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>
              
            <div className="p-5 sm:p-6">
              
              {/* JOB INFO */}
              <div className="mb-6 rounded-xl border border-purple-100 bg-gradient-to-r from-purple-50 to-indigo-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-purple-100">
                    <Building2 size={18} className="text-purple-600" />
                  </div>
              
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-purple-600">
                      Matching for
                    </p>
              
                    <h3 className="mt-1 truncate text-base sm:text-lg font-bold text-slate-900">
                      {matchJob.company || "Unknown Company"}
                    </h3>
              
                    <div className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                      <BriefcaseBusiness size={14} className="shrink-0" />
                      <span className="truncate">
                        {matchJob.position || "Untitled Position"}
                      </span>
                    </div>
              
                    {matchJob.location && (
                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                        <MapPin size={13} className="shrink-0" />
                        <span className="truncate">{matchJob.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
                  
              {/* RESUME */}
              <div className="mb-5">
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Select Resume
                </label>
                  
                <select
                  value={selectedResumeId}
                  onChange={(e) => setSelectedResumeId(e.target.value)}
                  className="
                    h-11 w-full rounded-xl border border-slate-200 bg-slate-50
                    px-4 text-sm font-medium text-slate-700
                    transition focus:bg-white focus:outline-none
                    focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                    cursor-pointer
                  "
                >
                  <option value="">Select a resume</option>
                  
                  {resumes.map((resume) => (
                    <option key={resume.id} value={resume.id}>
                      {resume.title}
                      {resume.is_default ? " (Default)" : ""}
                    </option>
                  ))}
                </select>
                
                <p className="mt-1.5 text-xs text-slate-400">
                  Choose the resume you want to compare with this job.
                </p>
              </div>
                
              {/* JOB DESCRIPTION */}
              <div className="mb-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="block text-sm font-semibold text-slate-800">
                    Job Description
                  </label>
                
                  <span className="text-xs text-slate-400">
                    Editable
                  </span>
                </div>
                
                <p className="mb-2 text-xs text-slate-500">
                  The saved job description is loaded automatically. You can edit it
                  before running the match.
                </p>
                
                <textarea
                  value={matchDescription}
                  onChange={(e) => setMatchDescription(e.target.value)}
                  placeholder="Paste the job description here..."
                  rows="8"
                  className="
                    w-full resize-none rounded-xl border border-slate-200
                    bg-slate-50 px-4 py-3 text-sm text-slate-700
                    placeholder:text-slate-400 transition
                    focus:bg-white focus:outline-none
                    focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                  "
                />
              </div>
                
              {/* MATCH BUTTON */}
              <button
                onClick={handleMatch}
                disabled={matchLoading}
                type="button"
                className="
                  inline-flex w-full items-center justify-center gap-2
                  rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold
                  text-white shadow-sm transition
                  hover:bg-purple-700 hover:shadow-md
                  disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer
                "
              >
                <Sparkles size={17} />
                
                {matchLoading ? "Analyzing Resume..." : "Match Resume"}
              </button>
                
              {/* MATCH RESULT */}
              {matchResult && (
                <div className="mt-7 border-t border-slate-200 pt-7">
                
                  {/* RESULT HEADER */}
                  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                        AI Analysis
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-slate-900">
                        Match Result
                      </h3>
                    </div>
              
                    <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-purple-50 px-4 py-3">
                      <div>
                        <p className="text-xs text-purple-600 font-medium">
                          Match Score
                        </p>
                        <p className="text-2xl font-bold text-purple-700">
                          {matchResult.match_score}%
                        </p>
                      </div>
                    </div>
                  </div>
              
                  {/* SKILLS GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
                    {/* MATCHED SKILLS */}
                    <div className="rounded-xl border border-green-100 bg-green-50/50 p-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="text-sm font-semibold text-green-800">
                          Matched Skills
                        </p>
              
                        <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                          {matchResult.matched_skills?.length || 0}
                        </span>
                      </div>
              
                      <div className="flex flex-wrap gap-2">
                        {matchResult.matched_skills?.length > 0 ? (
                          matchResult.matched_skills.map((skill, index) => (
                            <span
                              key={`${skill}-${index}`}
                              className="rounded-full border border-green-200 bg-white px-2.5 py-1 text-xs font-medium text-green-700"
                            >
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-slate-400">
                            No matched skills found
                          </span>
                        )}
                      </div>
                    </div>
                      
                    {/* MISSING SKILLS */}
                    <div className="rounded-xl border border-red-100 bg-red-50/50 p-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="text-sm font-semibold text-red-800">
                          Missing Skills
                        </p>
                      
                        <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
                          {matchResult.missing_skills?.length || 0}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {matchResult.missing_skills?.length > 0 ? (
                          matchResult.missing_skills.map((skill, index) => (
                            <span
                              key={`${skill}-${index}`}
                              className="rounded-full border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-700"
                            >
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-slate-400">
                            No missing skills
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                      
                  {/* RECOMMENDATIONS */}
                  {matchResult.recommendations?.length > 0 && (
                    <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                      <div className="mb-3 flex items-center gap-2">
                        <Sparkles size={16} className="text-amber-600" />
                        <p className="text-sm font-semibold text-amber-800">
                          Recommendations
                        </p>
                      </div>
                  
                      <ul className="space-y-2">
                        {matchResult.recommendations.map(
                          (recommendation, index) => (
                            <li
                              key={index}
                              className="flex gap-2 text-sm leading-relaxed text-slate-700"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                              <span>{recommendation}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  {/* AI SUMMARY */}
                  {matchResult.summary && (
                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="mb-2 text-sm font-semibold text-slate-800">
                        AI Summary
                      </p>
                  
                      <p className="text-sm leading-6 text-slate-600">
                        {matchResult.summary}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          MATCH HISTORY MODAL
          ===================================================== */}
      {historyJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
      
            {/* HEADER */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
                  <History size={19} className="text-indigo-600" />
                </div>
      
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    Match History
                  </h2>
      
                  <p className="mt-0.5 truncate text-xs sm:text-sm text-slate-500">
                    {historyJob.company || "Unknown Company"}{" "}
                    <span className="text-slate-300">•</span>{" "}
                    {historyJob.position || "Untitled Position"}
                  </p>
                </div>
              </div>
      
              <button
                onClick={() => {
                  setHistoryJob(null);
                  setMatchHistory([]);
                }}
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                title="Close"
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>
              
            <div className="p-5 sm:p-6">
              
              {/* JOB INFO */}
              <div className="mb-6 rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-blue-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white bg-white shadow-sm">
                    <Building2 size={18} className="text-indigo-600" />
                  </div>
              
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
                      Application
                    </p>
              
                    <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                      {historyJob.company || "Unknown Company"}
                    </p>
              
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                      <BriefcaseBusiness size={13} className="shrink-0" />
                      <span className="truncate">
                        {historyJob.position || "Untitled Position"}
                      </span>
              
                      {historyJob.location && (
                        <>
                          <span className="text-slate-300">•</span>
                          <MapPin size={13} className="shrink-0" />
                          <span className="truncate">{historyJob.location}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
                    
              {/* LOADING */}
              {historyLoading ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-14">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
              
                  <p className="mt-4 text-sm font-semibold text-slate-700">
                    Loading match history...
                  </p>
              
                  <p className="mt-1 text-xs text-slate-400">
                    Fetching your previous resume matches
                  </p>
                </div>

              ) : matchHistory.length === 0 ? (
              
                /* EMPTY STATE */
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <History size={23} className="text-slate-400" />
                  </div>
              
                  <h3 className="mt-4 text-base font-semibold text-slate-800">
                    No match history
                  </h3>
              
                  <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
                    No previous resume matches have been recorded for this job yet.
                  </p>
                </div>

              ) : (
              
                /* HISTORY LIST */
                <div className="space-y-4">
                
                  {/* SUMMARY */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Previous Matches
                      </p>
              
                      <p className="mt-0.5 text-xs text-slate-400">
                        {matchHistory.length} match
                        {matchHistory.length !== 1 ? "es" : ""} found
                      </p>
                    </div>
              
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                      <span className="text-xs text-slate-500">
                        Best score:{" "}
                      </span>
                      <span className="text-sm font-bold text-indigo-600">
                        {Math.max(
                          ...matchHistory.map((item) =>
                            Number(item?.match_score || 0)
                          )
                        )}
                        %
                      </span>
                    </div>
                  </div>
                      
                  {/* MATCH CARDS */}
                  {matchHistory.map((match) => {
                    const isBestMatch = match.id === bestMatchId;
                  
                    return (
                      <div
                        key={match.id}
                        className={`
                          rounded-xl border p-4 sm:p-5 transition-all duration-200
                          ${
                            isBestMatch
                              ? "border-green-200 bg-green-50/40 shadow-sm"
                              : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                          }
                        `}
                      >
                        {/* TOP */}
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        
                          <div className="flex min-w-0 items-center gap-3">
                            <div
                              className={`
                                flex h-10 w-10 shrink-0 items-center justify-center
                                rounded-lg border font-semibold text-sm
                                ${
                                  isBestMatch
                                    ? "border-green-200 bg-green-100 text-green-700"
                                    : "border-slate-200 bg-slate-100 text-slate-600"
                                }
                              `}
                            >
                              {match.resume_title
                                ? match.resume_title.charAt(0).toUpperCase()
                                : "R"}
                            </div>
                              
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-900">
                                {match.resume_title || "Resume"}
                              </p>
                              
                              <p className="mt-1 text-xs text-slate-400">
                                {match.created_at
                                  ? new Date(
                                      match.created_at
                                    ).toLocaleString()
                                  : "-"}
                              </p>
                            </div>
                          </div>
                                  
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <p className="text-xs text-slate-400">
                                Match Score
                              </p>
                                  
                              <p className="text-2xl font-bold text-indigo-600">
                                {match.match_score}%
                              </p>
                            </div>
                                  
                            {isBestMatch && (
                              <span className="inline-flex items-center rounded-full border border-green-200 bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
                                Best Match
                              </span>
                            )}
                          </div>
                        </div>
                          
                        {/* SKILLS */}
                        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                          
                          {/* MATCHED */}
                          <div className="rounded-xl border border-green-100 bg-green-50/50 p-4">
                            <div className="mb-3 flex items-center justify-between gap-2">
                              <p className="text-sm font-semibold text-green-800">
                                Matched Skills
                              </p>
                          
                              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                                {match.matched_skills?.length || 0}
                              </span>
                            </div>
                          
                            <div className="flex flex-wrap gap-2">
                              {match.matched_skills?.length > 0 ? (
                                match.matched_skills.map((skill, index) => (
                                  <span
                                    key={`${skill}-${index}`}
                                    className="rounded-full border border-green-200 bg-white px-2.5 py-1 text-xs font-medium text-green-700"
                                  >
                                    {skill}
                                  </span>
                                ))
                              ) : (
                                <span className="text-xs text-slate-400">
                                  None
                                </span>
                              )}
                            </div>
                          </div>
                            
                          {/* MISSING */}
                          <div className="rounded-xl border border-red-100 bg-red-50/50 p-4">
                            <div className="mb-3 flex items-center justify-between gap-2">
                              <p className="text-sm font-semibold text-red-800">
                                Missing Skills
                              </p>
                            
                              <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
                                {match.missing_skills?.length || 0}
                              </span>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              {match.missing_skills?.length > 0 ? (
                                match.missing_skills.map((skill, index) => (
                                  <span
                                    key={`${skill}-${index}`}
                                    className="rounded-full border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-700"
                                  >
                                    {skill}
                                  </span>
                                ))
                              ) : (
                                <span className="text-xs text-slate-400">
                                  None
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                            
                        {/* SUMMARY */}
                        {match.summary && (
                          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                            <p className="mb-2 text-sm font-semibold text-slate-800">
                              Match Summary
                            </p>
                        
                            <p className="text-sm leading-6 text-slate-600">
                              {match.summary}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}