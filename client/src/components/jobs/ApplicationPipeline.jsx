import { useMemo } from "react";

const STATUS_CONFIG = {
  Applied: {
    label: "Applied",
    description: "Application submitted",
    dot: "bg-green-500",
    badge: "bg-green-50 text-green-700 border-green-200",
    header: "border-t-green-500",
  },
  Interview: {
    label: "Interview",
    description: "Interview stage",
    dot: "bg-yellow-500",
    badge: "bg-yellow-50 text-yellow-700 border-yellow-200",
    header: "border-t-yellow-500",
  },
  Offer: {
    label: "Offer",
    description: "Offer received",
    dot: "bg-blue-500",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    header: "border-t-blue-500",
  },
  Rejected: {
    label: "Rejected",
    description: "Application rejected",
    dot: "bg-red-500",
    badge: "bg-red-50 text-red-700 border-red-200",
    header: "border-t-red-500",
  },
};

const STATUS_ORDER = [
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

export default function ApplicationPipeline({
  jobs = [],
  onStatusChange,
}) {
  const groupedJobs = useMemo(() => {
    return STATUS_ORDER.reduce((groups, status) => {
      groups[status] = jobs.filter(
        (job) => job.status === status
      );

      return groups;
    }, {});
  }, [jobs]);

  const handleStatusChange = (job, status) => {
    if (job.status === status) return;

    onStatusChange(job, status);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 md:p-6 mb-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />

            <h2 className="text-xl font-semibold text-gray-800">
              Application Pipeline
            </h2>
          </div>

          <p className="text-sm text-gray-500 mt-1">
            Track your applications through each stage.
          </p>
        </div>

        <div className="text-sm text-gray-500">
          <span className="font-semibold text-gray-800">
            {jobs.length}
          </span>{" "}
          total application{jobs.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* PIPELINE */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATUS_ORDER.map((status) => {
          const config = STATUS_CONFIG[status];
          const statusJobs = groupedJobs[status];

          return (
            <div
              key={status}
              className={`
                bg-gray-50
                border
                border-gray-200
                border-t-4
                ${config.header}
                rounded-xl
                overflow-hidden
                transition-all
                duration-300
                hover:shadow-md
              `}
            >
              {/* COLUMN HEADER */}
              <div className="bg-white px-4 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${config.dot}`}
                      />

                      <h3 className="font-semibold text-gray-800">
                        {config.label}
                      </h3>
                    </div>

                    <p className="text-xs text-gray-500 mt-1 ml-4">
                      {config.description}
                    </p>
                  </div>

                  <span
                    className={`
                      shrink-0
                      min-w-8
                      h-8
                      px-2
                      flex
                      items-center
                      justify-center
                      rounded-lg
                      text-sm
                      font-semibold
                      border
                      ${config.badge}
                    `}
                  >
                    {statusJobs.length}
                  </span>
                </div>
              </div>

              {/* JOB CARDS */}
              <div className="p-3 space-y-3 min-h-[150px]">
                {statusJobs.length === 0 ? (
                  <div className="flex flex-col items-center justify-center min-h-[120px] text-center">
                    <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center mb-2">
                      <span className="text-gray-300 text-sm">
                        —
                      </span>
                    </div>

                    <p className="text-sm text-gray-400">
                      No applications
                    </p>
                  </div>
                ) : (
                  statusJobs.map((job) => (
                    <div
                      key={job.id}
                      className="
                        bg-white
                        border
                        border-gray-200
                        rounded-xl
                        p-4
                        shadow-sm
                        transition-all
                        duration-200
                        hover:-translate-y-0.5
                        hover:shadow-md
                      "
                    >
                      {/* JOB INFO */}
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 shrink-0 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 font-semibold text-sm">
                          {(job.company || "J")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 text-sm truncate">
                            {job.position || "Untitled Position"}
                          </p>

                          <p className="text-sm text-gray-500 mt-0.5 truncate">
                            {job.company || "Unknown Company"}
                          </p>
                        </div>
                      </div>

                      {/* LOCATION */}
                      {job.location && (
                        <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                          <span>📍</span>
                          <span className="truncate">
                            {job.location}
                          </span>
                        </div>
                      )}

                      {/* STATUS */}
                      <div className="mt-3">
                        <span
                          className={`
                            inline-flex
                            items-center
                            px-2.5
                            py-1
                            rounded-full
                            text-xs
                            font-medium
                            border
                            ${config.badge}
                          `}
                        >
                          {config.label}
                        </span>
                      </div>

                      {/* STATUS SELECT */}
                      <div className="mt-3">
                        <select
                          value={job.status}
                          onChange={(e) =>
                            handleStatusChange(
                              job,
                              e.target.value
                            )
                          }
                          className="
                            w-full
                            h-9
                            border
                            border-gray-200
                            rounded-lg
                            px-3
                            text-xs
                            font-medium
                            text-gray-600
                            bg-gray-50
                            hover:bg-white
                            focus:outline-none
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-500/10
                            transition
                            cursor-pointer
                          "
                        >
                          {STATUS_ORDER.map((option) => (
                            <option
                              key={option}
                              value={option}
                            >
                              Move to {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}