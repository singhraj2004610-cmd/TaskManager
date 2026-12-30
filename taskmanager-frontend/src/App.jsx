import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import { useState, useEffect } from "react";
import Footer from "./components/Footer";
import ScrollToHash from "./components/ScrollToHash";
import Sidebar from "./components/Sidebar";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import LandingPageEditor from "./pages/LandingPageEditor";
import { getCurrentUser } from "./services/api";


function App() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkLogin() {
      const token = localStorage.getItem("token");

      if (!token) {
        if (active) {
          setIsLoggedIn(false);
          setIsAdmin(false);
          setIsCheckingAuth(false);
        }
        return;
      }

      try {
        const user = await getCurrentUser(token);

        if (!active) return;

        const admin = user.roles?.includes("Admin") || false;

        setIsLoggedIn(true);
        setIsAdmin(admin);

        const currentPath = window.location.pathname;

        // Redirect authenticated users away from public pages.
        if (
          currentPath === "/" ||
          currentPath === "/login" ||
          currentPath === "/register"
        ) {
          navigate(admin ? "/admin" : "/dashboard", {
            replace: true,
          });
        }
      } catch (error) {
        if (!active) return;

        console.error("Session verification failed:", error);

        localStorage.removeItem("token");
        setIsLoggedIn(false);
        setIsAdmin(false);
      } finally {
        if (active) {
          setIsCheckingAuth(false);
        }
      }
    }

    checkLogin();

    window.addEventListener("authChanged", checkLogin);

    return () => {
      active = false;
      window.removeEventListener("authChanged", checkLogin);
    };
  }, [navigate]);

  // Wait until the saved session has been checked.
  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Checking your session...</p>
      </div>
    );
  }

  const dashboardPath = isAdmin ? "/admin" : "/dashboard";

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div
        className={
          isLoggedIn ? "flex h-[calc(100vh-68px)] overflow-hidden" : ""
        }
      >
        {isLoggedIn && <Sidebar />}

        <main className="min-w-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 md:px-8 lg:px-10">
          <ScrollToHash />

          <div className="min-w-0 flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  isLoggedIn ? (
                    <Navigate to={dashboardPath} replace />
                  ) : (
                    <Home />
                  )
                }
              />

              <Route
                path="/login"
                element={
                  isLoggedIn ? (
                    <Navigate to={dashboardPath} replace />
                  ) : (
                    <Login />
                  )
                }
              />

              <Route
                path="/register"
                element={
                  isLoggedIn ? (
                    <Navigate to={dashboardPath} replace />
                  ) : (
                    <Register />
                  )
                }
              />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route path="/forgot-password" element={<ForgotPassword />} />

              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />

              <Route
                path="/admin/landing-page"
                element={
                  <AdminRoute>
                    <LandingPageEditor />
                  </AdminRoute>
                }
              />
            </Routes>
          </div>
        </main>
      </div>

      {!isLoggedIn && <Footer />}
    </div>
  );
}

export default App;
