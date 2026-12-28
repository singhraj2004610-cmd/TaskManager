import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/api";
import { UserRound, Menu, X } from "lucide-react";

function Navbar() {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    setMobileMenuOpen(false);

    window.dispatchEvent(new Event("authChanged"));
    navigate("/");
  }

  function handleSectionClick(event, sectionId) {
    if (window.location.pathname === "/") {
      event.preventDefault();

      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }

    setMobileMenuOpen(false);
  }

  const navigationLinks = (
    <>
      <Link
        to="/#home"
        onClick={(event) => handleSectionClick(event, "home")}
        className="hover:text-blue-600"
      >
        Home
      </Link>

      <Link
        to="/#features"
        onClick={(event) => handleSectionClick(event, "features")}
        className="hover:text-blue-600"
      >
        Features
      </Link>

      <Link
        to="/#work"
        onClick={(event) => handleSectionClick(event, "work")}
        className="hover:text-blue-600"
      >
        Working
      </Link>

      <Link
        to="/#dash"
        onClick={(event) => handleSectionClick(event, "dash")}
        className="hover:text-blue-600"
      >
        Dashboard
      </Link>

      <Link
        to="/login"
        onClick={() => setMobileMenuOpen(false)}
        className="text-gray-700 hover:text-blue-600"
      >
        Login
      </Link>

      <Link
        to="/register"
        onClick={() => setMobileMenuOpen(false)}
        className="w-fit rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Register
      </Link>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex w-full items-center justify-between px-4 py-4 sm:px-6">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-blue-600 sm:text-2xl">
          TaskManager
        </Link>

        {/* Desktop Navigation */}
        {!user && (
          <div className="ml-auto hidden items-center gap-6 md:flex">
            {navigationLinks}
          </div>
        )}

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* Mobile Menu Button */}
          {!user && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex size-9 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}

          {/* Profile */}
          {user && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex size-9 items-center justify-center rounded-full text-gray-600 hover:bg-gray-200"
                aria-label="Open profile"
                aria-expanded={isOpen}
              >
                <UserRound size={24} />
              </button>

              {isOpen && (
                <div className="absolute right-0 z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-lg border border-gray-200 bg-white p-4 shadow-lg">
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
                    className="rounded-lg border border-red-600 px-4 py-1 text-red-600 hover:bg-red-600 hover:text-white"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {!user && mobileMenuOpen && (
        <div className="flex flex-col gap-4 border-t border-gray-100 bg-white px-5 py-5 md:hidden">
          {navigationLinks}
        </div>
      )}
    </nav>
  );
}

export default Navbar;