export default function ProfileCompletion({ profile, user }) {
  const fields = [
    {
      label: "Professional Headline",
      value: profile?.headline,
    },
    {
      label: "About",
      value: profile?.about,
    },
    {
      label: "Skills",
      value: profile?.skills,
    },
    {
      label: "Experience",
      value: profile?.experience,
    },
    {
      label: "Education",
      value: profile?.education,
    },
    {
      label: "City",
      value: profile?.city,
    },
    {
      label: "Country",
      value: profile?.country,
    },
    {
      label: "Profile Picture",
      value: user?.profile_picture,
    },
    {
      label: "GitHub",
      value: user?.github_username,
    },
    {
      label: "LinkedIn",
      value: user?.linkedin_url,
    },
    {
      label: "Portfolio",
      value: user?.portfolio_url,
    },
  ];

  const completedFields = fields.filter(
    (field) => field.value && String(field.value).trim() !== ""
  ).length;

  const totalFields = fields.length;

  const percentage = Math.round(
    (completedFields / totalFields) * 100
  );

  const missingFields = fields.filter(
    (field) => !field.value || String(field.value).trim() === ""
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Profile Completion
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Complete your profile to make it more attractive to recruiters.
          </p>
        </div>

        <div className="text-center">
          <span className="text-3xl font-bold text-blue-600">
            {percentage}%
          </span>

          <p className="text-xs text-gray-400">
            Complete
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
        <div
          className="bg-blue-600 h-3 rounded-full transition-all duration-700"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Status */}
      <div className="flex items-center justify-between mt-3">
        <p className="text-sm text-gray-500">
          {completedFields} of {totalFields} sections completed
        </p>

        {percentage === 100 ? (
          <span className="text-sm font-semibold text-green-600">
            Profile Complete ✓
          </span>
        ) : (
          <span className="text-sm font-semibold text-orange-500">
            Keep improving
          </span>
        )}
      </div>

      {/* Missing Fields */}
      {missingFields.length > 0 && (
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">
            Complete these sections
          </h3>

          <div className="flex flex-wrap gap-2">
            {missingFields.map((field) => (
              <span
                key={field.label}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-600"
              >
                {field.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}