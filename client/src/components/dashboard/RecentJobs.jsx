import { useNavigate } from "react-router-dom";

export default function RecentJobs({
  jobs = [],
  loading = false,
}) {
  const navigate = useNavigate();

  const getStatusClass = (status) => {
    switch (status) {
      case "Applied":
        return "bg-green-100 text-green-700 border border-green-200";

      case "Interview":
        return "bg-yellow-100 text-yellow-700 border border-yellow-200";

      case "Offer":
        return "bg-blue-100 text-blue-700 border border-blue-200";

      case "Rejected":
        return "bg-red-100 text-red-700 border border-red-200";

      default:
        return "bg-gray-100 text-gray-700 border border-gray-200";
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm mt-8 overflow-hidden transition-all duration-300 hover:shadow-lg">

      {/* Header */}
      <div className="p-6 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Recent Jobs
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Your latest job applications
          </p>
        </div>

        <button
          onClick={() => navigate("/jobs")}
          className="w-fit text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
        >
          View All →
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="p-12 text-center">
          <p className="text-gray-500 font-medium">
            Loading recent jobs...
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Please wait while we fetch your applications.
          </p>
        </div>
      )}

      {/* Empty */}
      {!loading && jobs.length === 0 && (
        <div className="p-12 text-center">
          <p className="text-gray-500 font-medium">
            No job applications found.
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Start tracking your job applications from the Jobs page.
          </p>

          <button
            onClick={() => navigate("/jobs")}
            className="mt-5 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            Add Your First Job
          </button>
        </div>
      )}

      {/* Jobs Table */}
      {!loading && jobs.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full">

            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Company
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Position
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Location
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Status
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Applied Date
                </th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job) => (
                <tr
                  key={job.id}
                  onClick={() => navigate(`/jobs/${job.id}`)}
                  className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">
                      {job.company || "-"}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-gray-700">
                      {job.position || "-"}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-gray-500">
                      {job.location || "-"}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusClass(
                        job.status
                      )}`}
                    >
                      {job.status || "Unknown"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-gray-500 text-sm">
                      {formatDate(job.applied_date)}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}