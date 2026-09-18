import { useState } from "react";
import { getCareerAnalysis } from "../../services/aiService";
import {
  Sparkles,
  BrainCircuit,
  CheckCircle2,
  AlertCircle,
  Rocket,
  Map,
  BriefcaseBusiness,
  Loader2,
  ArrowRight,
} from "lucide-react";

export default function AIAnalysis() {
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
      console.error("Career Analysis Error:", err);

      setError(
        err.response?.data?.error ||
          "Failed to generate career analysis."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full w-full min-w-0 overflow-x-hidden bg-slate-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <Sparkles size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
              AI Career Analysis
            </h1>

            <p className="mt-1 text-sm text-slate-500 md:text-base">
              Get personalized career insights based on your profile.
            </p>
          </div>
        </div>
      </div>

      {/* Analyze Banner */}
      <div className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-lg md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2">
              <BrainCircuit size={22} />
              <span className="text-sm font-semibold uppercase tracking-wide text-blue-100">
                AI Powered
              </span>
            </div>

            <h2 className="text-2xl font-bold md:text-3xl">
              Understand your career direction
            </h2>

            <p className="mt-2 text-sm leading-6 text-blue-100 md:text-base">
              Analyze your skills, experience and education to discover
              strengths, skill gaps, learning opportunities and suitable
              career paths.
            </p>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 shadow-md transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Analyze My Career
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle className="mt-0.5 shrink-0" size={20} />

          <div>
            <p className="font-semibold">Analysis failed</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="mb-6 rounded-2xl border border-blue-100 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <BrainCircuit size={28} />
          </div>

          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            AI is analyzing your profile
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Reviewing your skills, experience and career direction...
          </p>

          <Loader2
            size={22}
            className="mx-auto mt-5 animate-spin text-blue-600"
          />
        </div>
      )}

      {/* Results */}
      {analysis && !loading && (
        <div className="space-y-6">
          {/* Career Level */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BriefcaseBusiness size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Career Level
                </h2>
                <p className="text-sm text-slate-500">
                  Your current professional level
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-blue-50 p-5">
              <p className="text-2xl font-bold text-blue-600">
                {analysis.career_level || "Not available"}
              </p>
            </div>
          </div>

          {/* Strengths + Skill Gaps */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Strengths */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <CheckCircle2 size={21} />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-900">
                    Strengths
                  </h2>
                  <p className="text-sm text-slate-500">
                    Areas where your profile stands out
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {analysis.strengths?.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-green-800"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-green-600"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Gaps */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <AlertCircle size={21} />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-900">
                    Skill Gaps
                  </h2>
                  <p className="text-sm text-slate-500">
                    Skills that may need improvement
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {analysis.skill_gaps?.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-3 text-sm text-amber-800"
                  >
                    <AlertCircle
                      size={18}
                      className="mt-0.5 shrink-0 text-amber-600"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Skills */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Rocket size={21} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Recommended Skills
                </h2>
                <p className="text-sm text-slate-500">
                  Skills worth adding to your learning plan
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {analysis.recommended_skills?.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Learning Roadmap */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Map size={21} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Learning Roadmap
                </h2>
                <p className="text-sm text-slate-500">
                  A step-by-step path for your development
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {analysis.learning_roadmap?.map((item, index) => (
                <div
                  key={index}
                  className="relative border-l-2 border-blue-100 pl-6"
                >
                  <div className="absolute -left-[9px] top-0 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 ring-4 ring-white" />

                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                    Step {index + 1}
                  </p>

                  <h3 className="mt-1 text-lg font-semibold text-slate-900">
                    {item.step}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.topics?.map((topic, topicIndex) => (
                      <span
                        key={topicIndex}
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Projects */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Rocket size={21} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Recommended Projects
                </h2>
                <p className="text-sm text-slate-500">
                  Projects that can strengthen your portfolio
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {analysis.recommended_projects?.map((project, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-purple-100 bg-purple-50 p-4 text-sm font-medium text-purple-800"
                >
                  <span className="mr-2 font-bold">
                    {index + 1}.
                  </span>
                  {project}
                </div>
              ))}
            </div>
          </div>

          {/* Career Paths */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <BriefcaseBusiness size={21} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Recommended Career Paths
                </h2>
                <p className="text-sm text-slate-500">
                  Career directions aligned with your profile
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {analysis.career_paths?.map((path, index) => (
                <div
                  key={index}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-sm font-semibold text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600">
                      {index + 1}
                    </span>

                    <p className="font-medium text-slate-800">
                      {path}
                    </p>
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!analysis && !loading && !error && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm md:p-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <BrainCircuit size={30} />
          </div>

          <h3 className="mt-5 text-xl font-semibold text-slate-900">
            Ready for your career insights?
          </h3>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
            Click “Analyze My Career” to let AI review your profile and
            generate personalized career recommendations.
          </p>
        </div>
      )}
    </div>
  );
}