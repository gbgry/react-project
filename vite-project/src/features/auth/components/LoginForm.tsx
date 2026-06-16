import { useState, type FormEvent } from "react";
import LoginHeader from "../../../components/auth/LoginHeader";
import Divider from "../../../components/auth/Divider";
import SocialLogin from "../../../components/auth/SocialLogin";
import EmailInput from "../../../components/auth/EmailInput";
import PasswordInput from "../../../components/auth/passwordInput";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 w-full max-w-sm shadow-sm">
        {/* Header */}
        <LoginHeader />

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <EmailInput email={email} setEmail={setEmail} />

          {/* Password */}
          <PasswordInput
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
          />

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-3.5 h-3.5 accent-gray-900 cursor-pointer"
              />
              Remember me
            </label>
            <a
              href="#"
              className="text-xs text-gray-500 hover:text-gray-900 transition-colors"
            >
              Forgot password?
            </a>
          </div>

          {/* Error */}
          {error && (
            <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || success}
            className={`w-full py-2 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
              success
                ? "bg-green-500 text-white"
                : "bg-gray-900 text-white hover:bg-gray-700 active:scale-[0.98]"
            } disabled:opacity-70`}
          >
            {loading ? (
              <>
                <svg
                  className="w-4 h-4 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                Signing in…
              </>
            ) : success ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Signed in!
              </>
            ) : (
              "Sign in →"
            )}
          </button>
        </form>

        {/* Divider */}
        <Divider />

        {/* Social */}
        <SocialLogin />


        
        <p className="text-center text-xs text-gray-400 mt-5">
          No account?{" "}
          <a
            href="#"
            className="text-gray-600 font-medium hover:text-gray-900 transition-colors"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
