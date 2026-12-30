
import { useEffect, useState } from "react";
import { getAdminDashboard } from "../services/api";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const token = localStorage.getItem("token");

        const data = await getAdminDashboard(token);

        setDashboard(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  if (loading) {
    return <p>Loading Admin Dashboard...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="p-6">
      <h1 className="mb-4 text-3xl font-bold text-gray-800">
        Admin Dashboard
      </h1>

      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-xl font-semibold text-green-600">
          {dashboard.message}
        </h2>

        <p className="mt-2 text-gray-600">
          Your role: {dashboard.role}
        </p>
      </div>
    </div>
  );
}

export default AdminDashboard;
