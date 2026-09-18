import { useEffect, useState } from "react";

import StatsSection from "../../components/dashboard/StatsSection";
import ApplicationStatusChart from "../../components/dashboard/ApplicationStatusChart";
import { getJobs, getAnalytics, getDashboardStats } from "../../services/dashboardService";
import RecentJobs from "../../components/dashboard/RecentJobs";
import AICareerCard from "../../components/dashboard/AICareerCard";
import MatchScoreChart from "../../components/dashboard/MatchScoreChart";
import TopMatchedSkills from "../../components/dashboard/TopMatchedSkills";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loadingJobs, setLoadingJobs] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [jobsData, analyticsData, dashboardStatsData] = await Promise.all([
          getJobs(),
          getAnalytics(),
          getDashboardStats(),
        ]);

        const sortedJobs = [...jobsData].sort(
          (a, b) =>
            new Date(b.created_at) - new Date(a.created_at)
        );

        setJobs(sortedJobs.slice(0, 5));
        setAnalytics(analyticsData);
        setDashboardStats(dashboardStatsData);
      } catch (error) {
        console.error("Dashboard Error:", error);
      } finally {
        setLoadingJobs(false);
      }
    };

    loadDashboard();
  }, []);

  const bestMatchScore = analytics?.best_match?.match_score || 0;

  const bestMatchLabel =
    bestMatchScore >= 80
      ? "Excellent Match"
      : bestMatchScore >= 60
      ? "Good Match"
      : bestMatchScore >= 40
      ? "Average Match"
      : "Low Match";

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      {/* Summary Stats */}
      <StatsSection />

      {/* Application Status + Default Resume */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        {/* Application Status */}
        <ApplicationStatusChart
          stats={{
            applied: analytics?.status_counts?.Applied ?? 0,
            interview: analytics?.status_counts?.Interview ?? 0,
            offer: analytics?.status_counts?.Offer ?? 0,
            rejected: analytics?.status_counts?.Rejected ?? 0,
          }}
        />

        {/* Default Resume */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold">
            Default Resume
          </h2>

          <p className="text-gray-500 mt-1">
            Resume currently selected as default
          </p>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            {dashboardStats?.default_resume ? (
              <div>
                <p className="font-medium text-gray-900">
                  {dashboardStats.default_resume}
                </p>
            
                <p className="text-sm text-green-600 mt-1">
                  Currently selected as default
                </p>
              </div>
            ) : (
              <p className="font-medium text-gray-500">
                No default resume selected
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Resume Performance */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mt-6 transition-all duration-300 hover:shadow-lg">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Resume Performance
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Track how well your resume matches available jobs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">

          {/* Resume Matches */}
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-5">
            <p className="text-sm font-medium text-gray-500">
              Resume Matches
            </p>

            <p className="text-3xl font-bold text-purple-600 mt-3">
              {analytics?.resume_matches ?? 0}
            </p>

            <p className="text-xs text-gray-400 mt-2">
              Total resume-job matches
            </p>
          </div>

          {/* Average Match */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
            <p className="text-sm font-medium text-gray-500">
              Average Match
            </p>

            <p className="text-3xl font-bold text-blue-600 mt-3">
              {analytics?.average_match_score ?? 0}%
            </p>

            <p className="text-xs text-gray-400 mt-2">
              Average compatibility score
            </p>
          </div>

          {/* Best Match */}
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm font-medium text-gray-500">
              Best Match
            </p>

            <p className="text-3xl font-bold text-green-600 mt-3">
              {analytics?.best_match?.match_score ?? 0}%
            </p>

            <p className="text-xs text-gray-400 mt-2">
              Highest compatibility score
            </p>
          </div>

        </div>
      </div>

      {/* Best Job Match */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mt-6 transition-all duration-300 hover:shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              🏆 Best Job Match
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Your highest resume compatibility score
            </p>
          </div>

          <div className="text-3xl font-bold text-green-600">
            {analytics?.best_match?.match_score ?? 0}%
          </div>
        </div>

        {analytics?.best_match ? (
          <div className="mt-6 bg-green-50 border border-green-100 rounded-xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-gray-900">
                  {analytics.best_match.position || "Job"}
                </p>
        
                <p className="text-sm text-gray-600 mt-1">
                  {analytics.best_match.company || "Custom Job"}
                </p>
              </div>
        
              <span className="w-fit inline-flex items-center bg-green-600 text-white px-3 py-1.5 rounded-full text-sm font-medium">
                {bestMatchLabel}
              </span>
            </div>
        
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span>Match Score</span>
                <span className="font-medium text-gray-700">
                  {analytics.best_match.match_score ?? 0}%
                </span>
              </div>
        
              <div className="w-full h-2.5 bg-green-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-600 rounded-full transition-all duration-500"
                  style={{
                    width: `${analytics.best_match.match_score ?? 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 p-6 bg-gray-50 border border-gray-100 rounded-xl text-center">
            <p className="text-gray-500 font-medium">
              No resume matches yet.
            </p>
        
            <p className="text-sm text-gray-400 mt-1">
              Match your resume with a job to see your best opportunity here.
            </p>
          </div>
        )}
      </div>

      {/* Resume Match Score Distribution */}
      <div className="mt-6">
        <MatchScoreChart
          distribution={analytics?.match_score_distribution}
        />
      </div>

      {/* Top Matched Skills */}
      <div className="mt-6">
        <TopMatchedSkills
          skills={analytics?.top_matched_skills}
        />
      </div>

      {/* Recent Jobs */}
      <div className="mt-6">
        <RecentJobs jobs={jobs} loading={loadingJobs} />
        <AICareerCard />
      </div>

      
    </div>
  );
}