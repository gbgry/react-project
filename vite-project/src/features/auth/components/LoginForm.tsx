import { useState, type FormEvent } from "react";
import LoginHeader from "../../../components/auth/LoginHeader";
import Divider from "../../../components/auth/Divider";
import SocialLogin from "../../../components/auth/SocialLogin";
import EmailInput from "../../../components/auth/EmailInput";
import PasswordInput from "../../../components/auth/passwordInput";
import RememberForgot from "../../../components/auth/RememberForget";
import Button from "../../../components/ui/Button";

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
          <RememberForgot />

          {/* Error */}
          {error && (
            <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {/* Submit */}
          <Button loading={loading} success={success} />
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
