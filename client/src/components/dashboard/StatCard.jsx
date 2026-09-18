import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  color = "bg-blue-600",
  icon: Icon,
}) {
  const textColor = color.replace("bg-", "text-");

  return (
    <div
      className="
        bg-white
        border border-gray-200
        rounded-2xl
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h2
            className={`text-4xl font-bold mt-3 ${textColor}`}
          >
            {value}
          </h2>

          <p className="text-xs text-gray-400 mt-2">
            Updated from your dashboard
          </p>
        </div>

        <div
          className={`
            ${color}
            w-12
            h-12
            rounded-xl
            flex
            items-center
            justify-center
            shadow-sm
          `}
        >
          {Icon ? (
            <Icon
              className="text-white"
              size={22}
              strokeWidth={2}
            />
          ) : (
            <ArrowUpRight
              className="text-white"
              size={22}
              strokeWidth={2}
            />
          )}
        </div>
      </div>
    </div>
  );
}