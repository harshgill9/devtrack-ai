import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../services/profileService";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import Jobs from "../pages/jobs/Jobs";
import JobDetails from "../pages/jobs/JobDetails";
import Profile from "../pages/profile/Profile";
import Resumes from "../pages/resumes/Resumes";
import Analytics from "../pages/analytics/Analytics";
import AIAnalysis from "../pages/ai/AIAnalysis";
import Settings from "../pages/settings/Settings";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";



export default function AppRoutes() {
  const [user, setUser] = useState(null);

    const handleLoginSuccess = async () => {
      try {
        const userData = await getCurrentUser();
        setUser(userData);
      } catch (error) {
        console.error("Failed to load user after login:", error);
      }
    };

    useEffect(() => {
      const loadUser = async () => {
        const token = localStorage.getItem("access");
      
        if (!token) {
          setUser(null);
          return;
        }
      
        try {
          const userData = await getCurrentUser();
          setUser(userData);
        } catch (error) {
          console.error("Failed to load current user:", error);
          setUser(null);
        }
      };
    
      loadUser();
    }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login onLoginSuccess={handleLoginSuccess} />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Layout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout
                user={user}
                onUserUpdated={setUser}
              >
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <MainLayout
                user={user}
                onUserUpdated={setUser}
              >
                <Jobs />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute>
              <MainLayout
                user={user}
                onUserUpdated={setUser}
              >
                <JobDetails />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <MainLayout
                user={user}
                onUserUpdated={setUser}
              >
                <Profile onUserUpdated={setUser} />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <MainLayout
                user={user}
                onUserUpdated={setUser}
              >
                <Settings />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/resumes"
          element={
            <ProtectedRoute>
              <MainLayout
                user={user}
                onUserUpdated={setUser}
              >
              <Resumes />
            </MainLayout>
          </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <MainLayout
                user={user}
                onUserUpdated={setUser}
              >
                <Analytics />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/ai-analysis"
          element={
            <ProtectedRoute>
              <MainLayout
                user={user}
                onUserUpdated={setUser}
              >
                <AIAnalysis />
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}