
export default function TopMatchedSkills({ skills }) {
  const hasData = skills?.length > 0;

  const maxCount = hasData
    ? Math.max(...skills.map((item) => item.count))
    : 0;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 transition-all duration-300 hover:shadow-lg">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Top Matched Skills
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Skills that match your jobs most often
        </p>
      </div>

      {!hasData ? (
        <div className="py-10 text-center">
          <p className="text-gray-500 font-medium">
            No matched skills available yet.
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Match your resume with jobs to discover your strongest skills.
          </p>
        </div>
      ) : (
        <div className="space-y-5 mt-6">
          {skills.map((item, index) => {
            const percentage =
              maxCount > 0
                ? (item.count / maxCount) * 100
                : 0;

            return (
              <div key={`${item.skill}-${index}`}>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg bg-purple-100 text-purple-700 font-semibold text-sm">
                      {index + 1}
                    </span>

                    <span className="font-medium text-gray-800 truncate">
                      {item.skill}
                    </span>
                  </div>

                  <span className="shrink-0 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                    {item.count}{" "}
                    {item.count === 1 ? "match" : "matches"}
                  </span>
                </div>

                <div className="mt-3 ml-11">
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-600 rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
