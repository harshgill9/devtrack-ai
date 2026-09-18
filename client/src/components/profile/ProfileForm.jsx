import { useEffect, useState } from "react";

const initialForm = {
  headline: "",
  about: "",
  skills: "",
  experience: "",
  education: "",
  city: "",
  country: "",
};

export default function ProfileForm({
  profile,
  onSave,
  saving = false,
}) {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (profile) {
      setFormData({
        headline: profile.headline || "",
        about: profile.about || "",
        skills: profile.skills || "",
        experience: profile.experience || "",
        education: profile.education || "",
        city: profile.city || "",
        country: profile.country || "",
      });
    }
  }, [profile]);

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
      className="bg-white rounded-xl shadow p-6"
    >
      <h2 className="text-2xl font-semibold mb-6">
        Profile Information
      </h2>

      <div className="space-y-5">
        {/* Headline */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Professional Headline
          </label>

          <input
            type="text"
            name="headline"
            value={formData.headline}
            onChange={handleChange}
            placeholder="e.g. Full Stack Developer"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* About */}
        <div>
          <label className="block text-sm font-medium mb-2">
            About
          </label>

          <textarea
            name="about"
            value={formData.about}
            onChange={handleChange}
            rows={5}
            placeholder="Write a short introduction about yourself..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Skills
          </label>

          <input
            type="text"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="Python, Django, React, JavaScript, SQL"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <p className="text-xs text-gray-500 mt-1">
            Separate skills with commas.
          </p>
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Experience
          </label>

          <textarea
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            rows={5}
            placeholder="Describe your work experience, internships, projects..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Education */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Education
          </label>

          <textarea
            name="education"
            value={formData.education}
            onChange={handleChange}
            rows={4}
            placeholder="BCA, College name, graduation year..."
            className="w-full border rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* City + Country */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              City
            </label>

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. Moradabad"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Country
            </label>

            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="e.g. India"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Save */}
      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </form>
  );
}