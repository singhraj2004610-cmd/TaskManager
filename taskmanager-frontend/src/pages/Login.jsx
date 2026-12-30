import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, getCurrentUser } from "../services/api";
import ForgotPassword from "./ForgotPassword";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      const result = await loginUser(email, password);

      localStorage.setItem("token", result.token);

      // Get the logged-in user's information and roles
      const user = await getCurrentUser(result.token);

      window.dispatchEvent(new Event("authChanged"));

      // Navigate according to the user's role
      if (user.roles.includes("Admin")) {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      setMessage(error.message);
    }
  }
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="flex w-full max-w-5xl flex-col gap-8 rounded-2xl bg-white p-6 shadow-lg md:flex-row md:p-8">
        {/* Left Welcome Section */}
        <div className="flex flex-col justify-center rounded-tl-4xl rounded-br-4xl bg-blue-600 p-8 text-white md:w-1/2">
          <h2 className="mb-4 text-4xl font-bold">Welcome Back!</h2>

          <p className="text-lg text-blue-100">
            Your tasks are waiting for you. Stay organized, manage your work,
            and achieve your goals.
          </p>

          <div className="mt-8">
            <p className="text-sm text-blue-100">
              Log in and continue your productivity journey.
            </p>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="flex w-full flex-col justify-center p-3 md:w-1/2">
          <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
            Welcome Back
          </h1>

          <p className="mb-6 text-center text-gray-500">
            Login to your TaskManager account
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Email Address
                <span className="text-red-600">*</span>
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border-b border-gray-500 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Password
                <span className="text-red-600">*</span>
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-lg border-b border-gray-500 px-4 py-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="mt-2 text-right">
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {message && (
              <p className="text-center text-sm text-red-600">{message}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg shadow-2xl shadow-blue-600/50 bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Login
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-blue-600 hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
      {showForgotPassword && (
        <ForgotPassword onClose={() => setShowForgotPassword(false)} />
      )}
    </div>
  );
}

export default Login;
