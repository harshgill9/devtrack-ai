import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MatchScoreChart({ distribution }) {
  const data = [
    {
      name: "Excellent",
      value: distribution?.Excellent ?? 0,
    },
    {
      name: "Good",
      value: distribution?.Good ?? 0,
    },
    {
      name: "Average",
      value: distribution?.Average ?? 0,
    },
    {
      name: "Low",
      value: distribution?.Low ?? 0,
    },
  ];

  const hasData = data.some((item) => item.value > 0);

  const totalMatches = data.reduce(
    (total, item) => total + item.value,
    0
  );

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 transition-all duration-300 hover:shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Resume Match Performance
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Distribution of your resume match scores
          </p>
        </div>

        {hasData && (
          <div className="bg-purple-50 border border-purple-100 rounded-lg px-3 py-2">
            <p className="text-xs text-gray-500">
              Total Matches
            </p>

            <p className="text-lg font-bold text-purple-600">
              {totalMatches}
            </p>
          </div>
        )}
      </div>

      {!hasData ? (
        <div className="h-72 flex flex-col items-center justify-center">
          <p className="text-gray-500 font-medium">
            No resume match data available.
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Match your resume with jobs to see performance data.
          </p>
        </div>
      ) : (
        <div className="h-72 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 10,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />

              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                cursor={{ fill: "#f3f4f6" }}
                formatter={(value) => [
                  value,
                  "Matches",
                ]}
              />

              <Bar
                dataKey="value"
                fill="#7c3aed"
                radius={[8, 8, 0, 0]}
                barSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
