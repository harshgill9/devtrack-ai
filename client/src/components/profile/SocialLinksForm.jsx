import { useEffect, useState } from "react";

export default function SocialLinksForm({
  user,
  onSave,
  saving = false,
}) {
  const [formData, setFormData] = useState({
    github_username: "",
    linkedin_url: "",
    portfolio_url: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        github_username: user.github_username || "",
        linkedin_url: user.linkedin_url || "",
        portfolio_url: user.portfolio_url || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 mt-6"
    >
      <h2 className="text-2xl font-semibold mb-6">
        Social & Portfolio
      </h2>

      <div className="space-y-5">
        {/* GitHub */}
        <div>
          <label className="block text-sm font-medium mb-2">
            GitHub Username
          </label>

          <input
            type="text"
            name="github_username"
            value={formData.github_username}
            onChange={handleChange}
            placeholder="e.g. harshgill"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* LinkedIn */}
        <div>
          <label className="block text-sm font-medium mb-2">
            LinkedIn URL
          </label>

          <input
            type="url"
            name="linkedin_url"
            value={formData.linkedin_url}
            onChange={handleChange}
            placeholder="https://linkedin.com/in/username"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Portfolio */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Portfolio URL
          </label>

          <input
            type="url"
            name="portfolio_url"
            value={formData.portfolio_url}
            onChange={handleChange}
            placeholder="https://yourportfolio.com"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Social Links"}
        </button>
      </div>
    </form>
  );
}