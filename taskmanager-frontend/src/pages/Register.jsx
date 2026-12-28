import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import photo from "../assets/photo.jpg";
import {
  registerUser,
  verifyEmailOtp,
  resendRegistrationOtp,
} from "../services/api";
import OtpInput from "../components/OtpInput";
import { Eye, EyeOff } from "lucide-react";

const PASSWORD_REQUIREMENTS_MESSAGE =
  "Password needs 8+ chars, uppercase, lowercase, and a number.";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otp, setOtp] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [countdown, setCountdown] = useState(0);
  const [resending, setResending] = useState(false);

  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    if (!otpSent || countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((previous) => previous - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [otpSent, countdown]);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const emailPattern = /^[A-Za-z0-9._%+-]+@gmail\.com$/;

    if (!emailPattern.test(email.trim())) {
      setEmailError("Please enter a valid Gmail address.");
      return;
    }

    setEmailError("");

    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/\d/.test(password)
    ) {
      setMessage(PASSWORD_REQUIREMENTS_MESSAGE);
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const result = await registerUser(
        fullName,
        email,
        phoneNumber,
        password,
        confirmPassword,
      );

      setMessage(result);
      setOtp("");
      setCountdown(120);
      setOtpSent(true);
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

      const result = await resendRegistrationOtp(email);

      setOtp("");
      setCountdown(120);
      setMessage(result);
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

      const result = await verifyEmailOtp(email, otp);

      setMessage(result);

      // Clear registration fields after successful verification.
      setFullName("");
      setEmail("");
      setPhoneNumber("");
      setPassword("");
      setConfirmPassword("");
      setOtp("");
      setOtpSent(false);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="flex w-full max-w-5xl flex-col gap-8 rounded-2xl bg-white p-6 shadow-lg md:flex-row md:p-8">
        <div className="flex flex-col justify-center rounded-tl-4xl rounded-br-4xl bg-blue-600 p-8 text-white md:w-1/2">
          <h2 className="mb-4 text-4xl font-bold">Welcome to TaskManager</h2>

          <p className="text-lg text-blue-100">
            Organize your work, manage your tasks, and achieve your goals.
          </p>

          <div className="mt-8">
            <p className="text-sm text-blue-100">
              Your productivity journey starts here.
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center p-3">
          <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
            Create Account
          </h1>
          <p className="mb-6 text-center text-gray-500">
            Register for your TaskManager account
          </p>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Full Name<span class="required-star text-red-600">*</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Enter your full name"
                required
                maxLength={100}
                disabled={otpSent}
                className="w-full rounded-lg border-b border-gray-500 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Phone Number<span class="required-star text-red-600">*</span>
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(event) =>
                  setPhoneNumber(
                    event.target.value.replace(/[^0-9]/g, "").slice(0, 10),
                  )
                }
                placeholder="Enter your phone number"
                required
                minLength={10}
                maxLength={10}
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit phone number."
                disabled={otpSent}
                className="w-full rounded-lg border-b border-gray-500 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Email Address
                <span className="required-star text-red-600">*</span>
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setEmailError("");
                }}
                placeholder="Enter your Gmail address"
                required
                disabled={otpSent}
                className="w-full rounded-lg border-b border-gray-500 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              {emailError && (
                <p className="mt-1 text-sm text-red-600">{emailError}</p>
              )}
            </div>
            <div className="flex gap-2 md-w-1/2">
              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Password<span class="required-star text-red-600">*</span>
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Create a password"
                    required
                    disabled={otpSent}
                    className="w-full rounded-lg border-b border-gray-500 px-4 py-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={otpSent}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 disabled:opacity-50"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Confirm Password
                  <span class="required-star text-red-600">*</span>
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Confirm your password"
                    required
                    disabled={otpSent}
                    className="w-full rounded-lg border-b border-gray-500 px-4 py-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={otpSent}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 disabled:opacity-50"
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
            </div>
            {message && (
              <p className="text-center text-sm text-red-600">{message}</p>
            )}

            {!otpSent && (
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 py-3 font-semibold shadow-2xl shadow-blue-600/50 text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Sending OTP..." : "Register"}
              </button>
            )}
          </form>

          {otpSent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
              <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
                <h2 className="mb-2 text-center text-2xl font-bold text-gray-800">
                  Verify Your Email
                </h2>

                <p className="mb-6 text-center text-sm text-gray-500">
                  We have sent a verification code to
                  <span className="block font-semibold text-blue-600">
                    {email}
                  </span>
                </p>

                <label className="mb-2 block font-medium text-gray-700">
                  Enter Verification OTP
                </label>

                <OtpInput value={otp} onChange={setOtp} disabled={loading} />

                <div className="mt-4 text-center">
                  {countdown > 0 ? (
                    <p className="text-sm text-gray-500">
                      Resend OTP in{" "}
                      <span className="font-semibold text-blue-600">
                        {Math.floor(countdown / 60)}:
                        {String(countdown % 60).padStart(2, "0")}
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

                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={loading || otp.length !== 6}
                  className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>

                {message && (
                  <p className="mt-4 text-center text-sm text-green-600">
                    {message}
                  </p>
                )}
              </div>
            </div>
          )}

          <p className="mt-4 text-center text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
