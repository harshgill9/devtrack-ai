import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ApplicationStatusChart({ stats }) {
  const data = [
    {
      name: "Applied",
      value: stats?.applied ?? 0,
    },
    {
      name: "Interview",
      value: stats?.interview ?? 0,
    },
    {
      name: "Offer",
      value: stats?.offer ?? 0,
    },
    {
      name: "Rejected",
      value: stats?.rejected ?? 0,
    },
  ];

  const COLORS = [
    "#16a34a",
    "#eab308",
    "#2563eb",
    "#dc2626",
  ];

  const totalApplications = data.reduce(
    (total, item) => total + item.value,
    0
  );

  const hasData = totalApplications > 0;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 transition-all duration-300 hover:shadow-lg">
      <div className="mb-2">
        <h2 className="text-xl font-semibold text-gray-800">
          Application Status
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Overview of your job applications
        </p>
      </div>

      {!hasData ? (
        <div className="h-80 flex flex-col items-center justify-center">
          <p className="text-gray-500 font-medium">
            No application data available
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Start adding jobs to see your application progress.
          </p>
        </div>
      ) : (
        <div className="relative h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={72}
                outerRadius={112}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value, name) => [
                  value,
                  name,
                ]}
              />

              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-800">
                {totalApplications}
              </p>

              <p className="text-xs text-gray-500">
                Total Applications
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}