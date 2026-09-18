import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCareerAnalysis } from "../../services/aiService";

export default function AICareerCard() {
  const navigate = useNavigate();

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getCareerAnalysis();
      setAnalysis(data);
    } catch (err) {
      console.error("AI Career Analysis Error:", err);

      setError(
        err?.response?.data?.error ||
          "Failed to generate career analysis."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mt-6 transition-all duration-300 hover:shadow-lg">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            🤖 AI Career Analysis
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Get personalized career guidance based on your profile.
          </p>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="
            w-fit
            bg-blue-600
            text-white
            px-5
            py-2.5
            rounded-lg
            text-sm
            font-medium
            shadow-sm
            hover:bg-blue-700
            transition-colors
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >
          {loading ? "Analyzing..." : "Analyze My Career"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
          <p className="text-sm font-medium">
            {error}
          </p>
        </div>
      )}

      {/* Analysis */}
      {analysis && !loading && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* Career Level */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
            <p className="text-sm font-medium text-gray-500">
              Career Level
            </p>

            <p className="font-semibold text-blue-700 mt-3">
              {analysis.career_level || "Not available"}
            </p>
          </div>

          {/* Skill Gap */}
          <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-5">
            <p className="text-sm font-medium text-gray-500">
              Top Skill Gap
            </p>

            <p className="font-semibold text-yellow-700 mt-3">
              {analysis.skill_gaps?.[0] || "No major gaps"}
            </p>
          </div>

          {/* Recommended Skill */}
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm font-medium text-gray-500">
              Recommended Skill
            </p>

            <p className="font-semibold text-green-700 mt-3">
              {analysis.recommended_skills?.[0] ||
                "No recommendation"}
            </p>
          </div>

        </div>
      )}

      {/* Full Analysis */}
      {analysis && (
        <button
          onClick={() => navigate("/ai-analysis")}
          className="
            mt-5
            text-blue-600
            text-sm
            font-medium
            hover:text-blue-800
            transition-colors
            cursor-pointer
          "
        >
          View Full Analysis →
        </button>
      )}

    </div>
  );
}
