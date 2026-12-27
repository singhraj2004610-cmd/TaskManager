import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import { useState, useEffect } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
  !!localStorage.getItem("token")
);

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

      <main className="max-w-7xl mx-auto px-6 py-12">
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
      </main>
     {!isLoggedIn && (
  <footer className="border-t border-gray-200 bg-blue-950 py-8 text-center divide-y divide-gray-500">
    <div>
      <h4 className="text-lg font-bold text-white">TaskManager.</h4>
      <p className="mt-1 mb-2 text-sm text-gray-300">
        Organize your work. Simplify your life.
      </p>
    </div>

    <div>
      <p className="mt-4 text-xs text-gray-400">
        © 2026 TaskManager. All rights reserved.
      </p>
    </div>
  </footer>
)}
    </div>
  );
}

export default App;
