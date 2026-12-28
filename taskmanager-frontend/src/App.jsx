import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import { useState, useEffect } from "react";
import Footer from "./components/Footer";
import ScrollToHash from "./components/ScrollToHash";
import Sidebar from "./components/Sidebar";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    function checkLogin() {
      setIsLoggedIn(!!localStorage.getItem("token"));
    }

    window.addEventListener("authChanged", checkLogin);

    return () => {
      window.removeEventListener("authChanged", checkLogin);
    };
  }, []);
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div
        className={
          isLoggedIn ? "flex h-[calc(100vh-66px)] overflow-hidden" : ""
        }
      >
        {isLoggedIn && <Sidebar />}

        <main className="min-w-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 md:px-8 lg:px-10">
          <ScrollToHash />

          <div className="min-w-0 flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/forgot-password" element={<ForgotPassword />} />
            </Routes>
          </div>
        </main>
      </div>
      {!isLoggedIn && <Footer />}
    </div>
  );
}

export default App;
