import { useEffect, useState } from "react";

import {
  Briefcase,
  CheckCircle,
  Users,
  FileText,
  XCircle,
  Award,
} from "lucide-react";

import StatCard from "./StatCard";
import { getDashboardStats } from "../../services/dashboardService";

export default function StatsSection() {
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await getDashboardStats();
        setStatsData(data);
      } catch (error) {
        console.error("Dashboard Error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  if (!statsData) {
    return (
      <div className="text-center py-10 text-red-500">
        Failed to load dashboard data.
      </div>
    );
  }

  const stats = [
    {
      title: "Total Jobs",
      value: statsData.total_jobs ?? 0,
      color: "bg-blue-600",
      icon: Briefcase,
    },
    {
      title: "Applied",
      value: statsData.applied ?? 0,
      color: "bg-green-600",
      icon: CheckCircle,
    },
    {
      title: "Interviews",
      value: statsData.interview ?? 0,
      color: "bg-yellow-500",
      icon: Users,
    },
    {
      title: "Offers",
      value: statsData.offer ?? 0,
      color: "bg-purple-600",
      icon: Award,
    },
    {
      title: "Rejected",
      value: statsData.rejected ?? 0,
      color: "bg-red-600",
      icon: XCircle,
    },
    {
      title: "Resumes",
      value: statsData.total_resumes ?? 0,
      color: "bg-indigo-600",
      icon: FileText,
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            {...item}
          />
        ))}
      </div>
    </div>
  );
}