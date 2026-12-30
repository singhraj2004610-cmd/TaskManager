import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  changeProfilePassword,
  updateProfile,
} from "../services/api";
import { UserRound, Menu, X, Eye, EyeOff } from "lucide-react";

function Navbar() {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [showProfileModal, setShowProfileModal] = useState(false);

  const [profileFullName, setProfileFullName] = useState("");
  const [profilePhoneNumber, setProfilePhoneNumber] = useState("");

  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function closePasswordModal() {
    setShowPasswordModal(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
    setPasswordSuccess("");
  }

  function openProfileModal() {
    setProfileFullName(user.fullName || "");
    setProfilePhoneNumber(user.phoneNumber || "");
    setProfileError("");
    setProfileSuccess("");
    setIsOpen(false);
    setShowProfileModal(true);
  }

  function closeProfileModal() {
    setShowProfileModal(false);
    setProfileFullName("");
    setProfilePhoneNumber("");
    setProfileError("");
    setProfileSuccess("");
  }

  async function handleUpdateProfile(event) {
    event.preventDefault();

    setProfileError("");
    setProfileSuccess("");

    if (!profileFullName.trim()) {
      setProfileError("Full name is required.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setProfileError("Your session has expired. Please log in again.");
      return;
    }

    try {
      setProfileLoading(true);

      const updatedUser = await updateProfile(
        {
          fullName: profileFullName.trim(),
          phoneNumber: profilePhoneNumber.trim(),
        },
        token,
      );

      setUser(updatedUser);
      setProfileSuccess("Profile updated successfully.");

      setShowProfileModal(false);
    } catch (error) {
      setProfileError(error.message);
    } finally {
      setProfileLoading(false);
    }
  }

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

  async function handleChangePassword(event) {
    event.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setPasswordError("Your session has expired. Please log in again.");
      return;
    }

    try {
      setPasswordLoading(true);

      await changeProfilePassword(
        {
          currentPassword,
          newPassword,
          confirmPassword,
        },
        token,
      );

      setPasswordSuccess("Password changed successfully. Please log in again.");

      localStorage.removeItem("token");

      setUser(null);
      setShowPasswordModal(false);
      setIsOpen(false);

      window.dispatchEvent(new Event("authChanged"));
      navigate("/login");
    } catch (error) {
      setPasswordError(error.message);
    } finally {
      setPasswordLoading(false);
    }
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
        className="text-gray-800 hover:text-blue-600"
      >
        Login
      </Link>

      <Link
        to="/register"
        onClick={() => setMobileMenuOpen(false)}
        className="w-fit rounded-lg bg-gray-300 px-5 py-2 hover:bg-gray-400"
      >
        Register
      </Link>
    </>
  );

  return (
    <>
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
                      My Profile{" "}
                      <span className="text-green-500 bg-green-100 rounded-lg text-sm px-1 font-normal">
                        {user.roles?.includes("Admin") ? "Admin" : "User"}
                      </span>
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

                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        setShowPasswordModal(true);
                        setPasswordError("");
                        setPasswordSuccess("");
                      }}
                      className="block py-1 text-blue-600 hover:text-blue-700"
                    >
                      Change Password
                    </button>

                    <button
                      type="button"
                      onClick={openProfileModal}
                      className="block py-1 text-blue-600 hover:text-blue-700"
                    >
                      Edit Profile
                    </button>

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
      {showPasswordModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">
                Change Password
              </h2>

              <button
                type="button"
                onClick={closePasswordModal}
                className="text-2xl text-gray-500 hover:text-gray-800"
                aria-label="Close popup"
              >
                &times;
              </button>
            </div>

            {passwordError && (
              <div className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-700">
                {passwordError}
              </div>
            )}

            {passwordSuccess && (
              <div className="mb-4 rounded-lg bg-green-100 p-3 text-sm text-green-700">
                {passwordSuccess}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Current Password
                </label>

                <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Enter current password"
                />
                 <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                  aria-label={showCurrentPassword ? "Hide password" : "Show password"}
                >
                  {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  New Password
                </label>
                <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Enter new password"
                />
                 <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                  aria-label={showNewPassword ? "Hide password" : "Show password"}
                >
                  {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Confirm New Password
                </label>
                <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Confirm new password"
                />
                 <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closePasswordModal}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {passwordLoading ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showProfileModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">Edit Profile</h2>

              <button
                type="button"
                onClick={closeProfileModal}
                className="text-2xl text-gray-500 hover:text-gray-800"
                aria-label="Close popup"
              >
                &times;
              </button>
            </div>

            {profileError && (
              <div className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-700">
                {profileError}
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <input
                  type="text"
                  value={profileFullName}
                  onChange={(e) => setProfileFullName(e.target.value)}
                  required
                  maxLength={100}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Email
                </label>

                <input
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="w-full cursor-not-allowed rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-gray-500"
                />

                <p className="mt-1 text-xs text-gray-500">
                  Email address cannot be changed here.
                </p>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={profilePhoneNumber}
                  onChange={(e) => setProfilePhoneNumber(e.target.value)}
                  maxLength={20}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeProfileModal}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={profileLoading}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {profileLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
