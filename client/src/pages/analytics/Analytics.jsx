import { useEffect, useMemo, useState } from "react";
import { getAnalytics } from "../../services/analyticsService";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  BarChart3,
  BriefcaseBusiness,
  FileCheck2,
  Gift,
  TrendingUp,
  CheckCircle2,
  Clock3,
  XCircle,
  Sparkles,
  CalendarDays,
  Target,
} from "lucide-react";

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const result = await getAnalytics();
        setData(result);
      } catch (err) {
        console.error("Analytics Error:", err);
        setError("Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  const statusCounts = data?.status_counts || {};

  const statusChartData = [
    {
      name: "Applied",
      count: statusCounts.Applied || 0,
    },
    {
      name: "Interview",
      count: statusCounts.Interview || 0,
    },
    {
      name: "Offer",
      count: statusCounts.Offer || 0,
    },
    {
      name: "Rejected",
      count: statusCounts.Rejected || 0,
    },
  ];

  const matchScoreData = useMemo(
    () =>
      data?.recent_matches?.map((match, index) => ({
        name: `Match ${index + 1}`,
        score: Number(match?.match_score || 0),
      })) || [],
    [data]
  );

  const totalApplications = Number(data?.total_jobs || 0);
  const resumeMatches = Number(data?.resume_matches || 0);
  const averageScore = Number(data?.average_match_score || 0);
  const offers = Number(statusCounts.Offer || 0);

  const getScoreStyle = (score) => {
    if (score >= 80) {
      return "bg-green-50 text-green-700 border-green-100";
    }

    if (score >= 60) {
      return "bg-yellow-50 text-yellow-700 border-yellow-100";
    }

    return "bg-red-50 text-red-700 border-red-100";
  };

  if (loading) {
    return (
      <div className="min-h-full bg-slate-50 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="h-9 w-48 animate-pulse rounded-lg bg-slate-200" />
            <div className="mt-3 h-5 w-80 animate-pulse rounded bg-slate-200" />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-32 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>

          <div className="mt-6 h-96 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-full bg-slate-50 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
              <XCircle className="text-red-500" size={24} />
            </div>

            <h2 className="mt-4 text-lg font-semibold text-slate-900">
              Unable to load analytics
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {error}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full w-full min-w-0 overflow-x-hidden bg-slate-50 p-4 md:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* HEADER */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                  <BarChart3 size={22} />
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                    Analytics
                  </h1>

                  <p className="mt-1 text-sm text-slate-500 md:text-base">
                    Track your job applications and resume performance.
                  </p>
                </div>
              </div>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700">
              <Sparkles size={16} />
              Career Insights
            </div>
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Applications */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Applications
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {totalApplications}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BriefcaseBusiness size={21} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
              <TrendingUp size={14} className="text-blue-500" />
              Jobs tracked in your pipeline
            </div>
          </div>

          {/* Resume Matches */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Resume Matches
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {resumeMatches}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <FileCheck2 size={21} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
              <Target size={14} className="text-purple-500" />
              Resume-to-job comparisons
            </div>
          </div>

          {/* Average Score */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Average Match Score
                </p>

                <p className="mt-2 text-3xl font-bold text-purple-600">
                  {averageScore}%
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Target size={21} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
              <BarChart3 size={14} className="text-purple-500" />
              Overall resume relevance
            </div>
          </div>

          {/* Offers */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Offers
                </p>

                <p className="mt-2 text-3xl font-bold text-blue-600">
                  {offers}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Gift size={21} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
              <CheckCircle2 size={14} className="text-blue-500" />
              Offers received
            </div>
          </div>
        </div>

        {/* APPLICATION STATUS */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Application Status
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Current breakdown of your application pipeline.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {/* Applied */}
            <div className="rounded-xl border border-green-100 bg-green-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-green-700">
                  Applied
                </span>

                <CheckCircle2 size={18} className="text-green-600" />
              </div>

              <p className="mt-3 text-2xl font-bold text-green-700">
                {statusCounts.Applied || 0}
              </p>
            </div>

            {/* Interview */}
            <div className="rounded-xl border border-yellow-100 bg-yellow-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-yellow-700">
                  Interviews
                </span>

                <Clock3 size={18} className="text-yellow-600" />
              </div>

              <p className="mt-3 text-2xl font-bold text-yellow-700">
                {statusCounts.Interview || 0}
              </p>
            </div>

            {/* Offer */}
            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-700">
                  Offers
                </span>

                <Gift size={18} className="text-blue-600" />
              </div>

              <p className="mt-3 text-2xl font-bold text-blue-700">
                {statusCounts.Offer || 0}
              </p>
            </div>

            {/* Rejected */}
            <div className="rounded-xl border border-red-100 bg-red-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-red-700">
                  Rejected
                </span>

                <XCircle size={18} className="text-red-600" />
              </div>

              <p className="mt-3 text-2xl font-bold text-red-700">
                {statusCounts.Rejected || 0}
              </p>
            </div>
          </div>
        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {/* Application Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-slate-900">
                Application Overview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Applications by current status.
              </p>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={statusChartData}
                  margin={{
                    top: 10,
                    right: 10,
                    left: -15,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                  />

                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12 }}
                  />

                  <Tooltip
                    cursor={{ fill: "rgba(148, 163, 184, 0.08)" }}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      boxShadow:
                        "0 10px 25px rgba(15, 23, 42, 0.08)",
                    }}
                  />

                  <Bar
                    dataKey="count"
                    name="Applications"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Match Score Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-slate-900">
                Resume Match Scores
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Recent resume-to-job compatibility scores.
              </p>
            </div>

            {matchScoreData.length === 0 ? (
              <div className="flex h-80 flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                  <FileCheck2 size={22} />
                </div>

                <p className="mt-4 font-medium text-slate-700">
                  No match data yet
                </p>

                <p className="mt-1 max-w-xs text-sm text-slate-400">
                  Match a resume with a job to start seeing performance data.
                </p>
              </div>
            ) : (
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={matchScoreData}
                    margin={{
                      top: 10,
                      right: 10,
                      left: -15,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="name"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 12 }}
                    />

                    <YAxis
                      domain={[0, 100]}
                      allowDecimals={false}
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 12 }}
                    />

                    <Tooltip
                      formatter={(value) => [`${value}%`, "Match Score"]}
                      cursor={{ fill: "rgba(148, 163, 184, 0.08)" }}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                        boxShadow:
                          "0 10px 25px rgba(15, 23, 42, 0.08)",
                      }}
                    />

                    <Bar
                      dataKey="score"
                      name="Match Score"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* RECENT MATCHES */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 md:p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Resume Matches
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Review your latest resume compatibility results.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
              <FileCheck2 size={14} />
              {data?.recent_matches?.length || 0} recent matches
            </div>
          </div>

          {!data?.recent_matches ||
          data.recent_matches.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <FileCheck2 size={25} />
              </div>

              <h3 className="mt-4 font-semibold text-slate-800">
                No resume matches yet
              </h3>

              <p className="mt-1 max-w-md text-sm text-slate-500">
                Your resume matching results will appear here once you compare
                a resume with a job.
              </p>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[950px]">
                <thead className="bg-slate-50">
                  <tr className="border-b border-slate-100">
                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Resume
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Job
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Match
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Matched Skills
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Missing Skills
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Date
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {data.recent_matches.map((match) => {
                    const score = Number(match?.match_score || 0);

                    return (
                      <tr
                        key={match.id}
                        className="border-b border-slate-100 transition last:border-0 hover:bg-slate-50/70"
                      >
                        {/* Resume */}
                        <td className="max-w-[180px] px-5 py-5 align-top">
                          <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                              <FileCheck2 size={17} />
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-800">
                                {match.resume_title ||
                                  `Resume #${match.resume_id}`}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Job */}
                        <td className="max-w-[210px] px-5 py-5 align-top">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {match.position ||
                              match.job?.position ||
                              `Job #${match.job_id}`}
                          </p>

                          {match.company && (
                            <p className="mt-1 truncate text-xs text-slate-500">
                              {match.company}
                            </p>
                          )}
                        </td>

                        {/* Score */}
                        <td className="px-5 py-5 align-top">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-bold ${getScoreStyle(
                              score
                            )}`}
                          >
                            {score}%
                          </span>
                        </td>

                        {/* Matched Skills */}
                        <td className="max-w-[230px] px-5 py-5 align-top">
                          <div className="flex flex-wrap gap-1.5">
                            {match.matched_skills?.length > 0 ? (
                              match.matched_skills.slice(0, 6).map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-full border border-green-100 bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-700"
                                >
                                  {skill}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-slate-400">
                                None
                              </span>
                            )}

                            {match.matched_skills?.length > 6 && (
                              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                                +{match.matched_skills.length - 6}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Missing Skills */}
                        <td className="max-w-[230px] px-5 py-5 align-top">
                          <div className="flex flex-wrap gap-1.5">
                            {match.missing_skills?.length > 0 ? (
                              match.missing_skills.slice(0, 6).map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-full border border-red-100 bg-red-50 px-2.5 py-1 text-[11px] font-medium text-red-700"
                                >
                                  {skill}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-slate-400">
                                None
                              </span>
                            )}

                            {match.missing_skills?.length > 6 && (
                              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                                +{match.missing_skills.length - 6}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Date */}
                        <td className="whitespace-nowrap px-5 py-5 align-top">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <CalendarDays size={14} />

                            {match.created_at
                              ? new Date(
                                  match.created_at
                                ).toLocaleDateString()
                              : "-"}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}