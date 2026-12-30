import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../services/api";

function AdminRoute({ children }) {
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    async function verifyAdmin() {
      const token = localStorage.getItem("token");

      if (!token) {
        setIsAdmin(false);
        return;
      }

      try {
        const user = await getCurrentUser(token);

        setIsAdmin(user.roles.includes("Admin"));
      } catch (error) {
        setIsAdmin(false);
      }
    }

    verifyAdmin();
  }, []);

  if (isAdmin === null) {
    return <p className="p-6 text-center">Verifying Admin access...</p>;
  }

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default AdminRoute;