import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/api";
import { UserRound } from "lucide-react";

function Navbar() {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUser() {
      const token = localStorage.getItem("token");

      if (!token) {
        setUser(null);
        return;
      }

      try {
        const userData = await getCurrentUser(token);
        setUser(userData);
      } catch (error) {
        console.error("Failed to load profile:", error);
        setUser(null);
      }
    }

    fetchUser();
  }, [location]);

  function handleLogout() {
    localStorage.removeItem("token");
   
    setUser(null);
    setIsOpen(false);
     window.dispatchEvent(new Event("authChanged"));
    navigate("/");
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          TaskManager
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>

          {!user ? (
            <>
              <Link to="/login" className="text-gray-700 hover:text-blue-600">
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                className="text-gray-700 hover:text-blue-600"
              >
                Dashboard
              </Link>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex size-8 items-center justify-center rounded-full bg-gray-400 text-white hover:bg-gray-600"
                  aria-label="Open profile"
                >
                  <UserRound size={24} />
                </button>

                {isOpen && (
                  <div className="absolute right-0 z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white p-4 shadow-lg">
                    <h3 className="mb-3 text-lg font-semibold text-gray-800">
                      My Profile
                    </h3>

                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="text-gray-500">Full Name</p>
                        <p className="font-medium text-gray-800">
                          {user.fullName}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500">Email</p>
                        <p className="break-all font-medium text-gray-800">
                          {user.email}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500">Phone</p>
                        <p className="font-medium text-gray-800">
                          {user.phoneNumber}
                        </p>
                      </div>
                    </div>

                    <hr className="my-4" />

                    <button
                      onClick={handleLogout}
                      className="w-full rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
