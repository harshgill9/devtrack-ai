import { useEffect, useState } from "react";
import {
  Eye,
  EyeOff,
  Settings as SettingsIcon,
  ShieldCheck,
  Mail,
  User,
  LockKeyhole,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  getCurrentUser,
  changePassword,
} from "../../services/profileService";

export default function Settings() {
  const [user, setUser] = useState(null);

  const [passwordData, setPasswordData] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await getCurrentUser();
        setUser(userData);
      } catch (error) {
        console.error("Failed to load user:", error);
      }
    };

    loadUser();
  }, []);

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    setPasswordLoading(true);
    setPasswordMessage("");
    setPasswordError("");

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>_\-]).{8,}$/;

    if (!passwordRegex.test(passwordData.new_password)) {
      setPasswordError(
        "Password must be at least 8 characters and include 1 capital letter, 1 number, and 1 special character."
      );
      setPasswordLoading(false);
      return;
    }

    if (passwordData.new_password !== passwordData.confirm_password) {
      setPasswordError("New password and confirm password do not match.");
      setPasswordLoading(false);
      return;
    }

    try {
      await changePassword(passwordData);

      setPasswordMessage("Password changed successfully.");

      setPasswordData({
        old_password: "",
        new_password: "",
        confirm_password: "",
      });
    } catch (error) {
      const data = error.response?.data;

      let message = "Failed to change password.";

      if (data) {
        const firstError = Object.values(data).flat()[0];

        if (firstError) {
          message = firstError;
        }
      }

      setPasswordError(message);
    } finally {
      setPasswordLoading(false);
    }
  };

  const PasswordField = ({
    label,
    value,
    field,
    show,
    setShow,
    placeholder,
  }) => (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) =>
            setPasswordData({
              ...passwordData,
              [field]: e.target.value,
            })
          }
          required
          minLength={8}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          {show ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-full w-full min-w-0 overflow-x-hidden bg-slate-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <SettingsIcon size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Settings
            </h1>

            <p className="mt-1 text-sm text-slate-500 md:text-base">
              Manage your account and security preferences.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-6">
        {/* Account Information */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5 md:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <User size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Account Information
                </h2>

                <p className="mt-0.5 text-sm text-slate-500">
                  Your registered account details.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 md:p-7">
            {/* Email */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Mail size={15} className="text-slate-400" />
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="truncate text-sm text-slate-600">
                  {user?.email || "Loading..."}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Your email address is read-only.
              </p>
            </div>

            {/* Username */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <User size={15} className="text-slate-400" />
                Username
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="truncate text-sm text-slate-600">
                  {user?.username || "Loading..."}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Your username cannot be changed here.
              </p>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5 md:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Security
                </h2>

                <p className="mt-0.5 text-sm text-slate-500">
                  Keep your account protected with a strong password.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handlePasswordChange}
            className="space-y-5 p-6 md:p-7"
          >
            <PasswordField
              label="Current Password"
              value={passwordData.old_password}
              field="old_password"
              show={showCurrentPassword}
              setShow={setShowCurrentPassword}
              placeholder="Enter your current password"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <PasswordField
                label="New Password"
                value={passwordData.new_password}
                field="new_password"
                show={showNewPassword}
                setShow={setShowNewPassword}
                placeholder="Enter a new password"
              />

              <PasswordField
                label="Confirm New Password"
                value={passwordData.confirm_password}
                field="confirm_password"
                show={showConfirmPassword}
                setShow={setShowConfirmPassword}
                placeholder="Confirm your new password"
              />
            </div>

            {/* Password Requirements */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <LockKeyhole
                  size={18}
                  className="mt-0.5 shrink-0 text-slate-500"
                />

                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Password requirements
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Use at least 8 characters, including one capital
                    letter, one number, and one special character.
                  </p>
                </div>
              </div>
            </div>

            {/* Error */}
            {passwordError && (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                <AlertCircle
                  size={19}
                  className="mt-0.5 shrink-0"
                />

                <p className="text-sm font-medium">
                  {passwordError}
                </p>
              </div>
            )}

            {/* Success */}
            {passwordMessage && (
              <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0"
                />

                <p className="text-sm font-medium">
                  {passwordMessage}
                </p>
              </div>
            )}

            {/* Button */}
            <div className="flex justify-end border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={passwordLoading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {passwordLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={18} />
                    Change Password
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Security Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <ShieldCheck
            size={20}
            className="mt-0.5 shrink-0 text-blue-600"
          />

          <div>
            <p className="text-sm font-semibold text-blue-900">
              Keep your account secure
            </p>

            <p className="mt-1 text-xs leading-5 text-blue-700">
              Use a unique password and avoid sharing your account
              credentials with anyone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}