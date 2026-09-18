import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  User,
  BarChart3,
  Sparkles,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Jobs",
      path: "/jobs",
      icon: <Briefcase size={20} />,
    },
    {
      name: "Resumes",
      path: "/resumes",
      icon: <FileText size={20} />,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: <BarChart3 size={20} />,
    },

    {
      name: "AI Analysis",
      path: "/ai-analysis",
      icon: <Sparkles size={20} />,
    },
    
    {
      name: "Profile",
      path: "/profile",
      icon: <User size={20} />,
    },
  ];

  return (
    <aside className="w-64 min-w-64 shrink-0 bg-slate-900 text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-blue-400">
          DevTrack AI
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Job Tracker
        </p>
      </div>

      <nav className="flex-1 mt-6 px-3">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
              location.pathname === item.path
                ? "bg-blue-600 text-white shadow-lg"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700 text-center text-sm text-slate-400">
        © 2026 DevTrack AI
      </div>
    </aside>
  );
}