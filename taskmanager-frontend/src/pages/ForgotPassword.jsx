import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import OtpInput from "../components/OtpInput";
import { Eye, EyeOff, X } from "lucide-react";
import {
  forgotPassword,
  verifyResetOtp,
  resetPassword,
  resendResetOtp,
} from "../services/api";

function ForgotPassword({ onClose }) {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [countdown, setCountdown] = useState(0);
  const [expiresAt, setExpiresAt] = useState(null);
  const [resending, setResending] = useState(false);


useEffect(() => {
  if (step !== 2 || !expiresAt) return;

  const updateCountdown = () => {
    const remaining = Math.max(
      0,
      Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 1000)
    );

    setCountdown(remaining);
  };

  updateCountdown();

  const timer = setInterval(updateCountdown, 250);

  return () => clearInterval(timer);
}, [step, expiresAt]);


  async function handleSendOtp(event) {
    event.preventDefault();
    setMessage("");

    try {
      setLoading(true);

     const result = await forgotPassword(email);

setMessage(result.message);
setOtp("");
setExpiresAt(result.expiresAt);
setStep(2);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResendOtp() {
    try {
      setResending(true);
      setMessage("");

    const result = await resendResetOtp(email);

setOtp("");
setExpiresAt(result.expiresAt);
setMessage(result.message);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setResending(false);
    }
  }

  async function handleVerifyOtp(event) {
    event.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const result = await verifyResetOtp(email, otp);

      setResetToken(result.resetToken);
      setMessage(result.message);
      setStep(3);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(event) {
    event.preventDefault();
    setMessage("");

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const result = await resetPassword(
        email,
        resetToken,
        newPassword,
        confirmPassword,
      );

      setMessage(result);
      setStep(4);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          aria-label="Close popup"
        >
          <X size={22} />
        </button>

        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          Forgot Password
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Recover your TaskManager account
        </p>

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-5">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your registered Gmail"
                required
                className="w-full rounded-lg border-b border-gray-500 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="space-y-5">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Enter 6-digit OTP
              </label>

              <OtpInput value={otp} onChange={setOtp} disabled={loading} />
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <div className="text-center">
              {countdown > 0 ? (
                <p className="text-sm text-gray-500">
                  You can request a new OTP in{" "}
                  <span className="font-semibold text-blue-600">
                    {countdown} seconds
                  </span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resending || loading}
                  className="font-semibold text-blue-600 hover:underline disabled:opacity-50"
                >
                  {resending ? "Sending..." : "Resend OTP"}
                </button>
              )}
            </div>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-5">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                New Password
              </label>

              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  placeholder="Enter new password"
                  required
                  minLength={8}
                  className="w-full rounded-lg border-b border-gray-500 px-4 py-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                  aria-label={
                    showNewPassword ? "Hide password" : "Show password"
                  }
                >
                  {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Use at least 8 characters, including an uppercase letter, a
                lowercase letter, and a number.
              </p>
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Confirm New Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Confirm new password"
                  required
                  className="w-full rounded-lg border-b border-gray-500 px-4 py-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Resetting Password..." : "Reset Password"}
            </button>
          </form>
        )}

        {step === 4 && (
          <div className="text-center">
            <p className="font-medium text-green-600">
              Password reset successfully!
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Back to Login
            </button>
          </div>
        )}

        {message && step !== 4 && (
          <p className="mt-5 text-center text-sm text-blue-600">{message}</p>
        )}

        {step !== 4 && (
          <p className="mt-6 text-center text-gray-600">
            Remember your password?{" "}
            <button
              type="button"
              onClick={onClose}
              className="font-semibold text-blue-600 hover:underline"
            >
              Login
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
