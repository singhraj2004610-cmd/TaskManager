import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h2 className="mb-3 text-2xl font-bold text-blue-600">
              TaskManager
            </h2>

            <p className="max-w-sm leading-relaxed text-gray-500">
              Your productivity partner. Organize your tasks, track your
              progress, and achieve more every day.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-bold text-gray-800">Quick Links</h3>

            <div className="flex flex-col gap-3 text-gray-500">
              <Link
                to="/#home"
                onClick={(event) => {
                  if (window.location.pathname === "/") {
                    event.preventDefault();
                    document.getElementById("home")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }
                }}
                className="hover:text-blue-600"
              >
                Home
              </Link>

              <Link
                to="/#features"
                onClick={(event) => {
                  if (window.location.pathname === "/") {
                    event.preventDefault();
                    document.getElementById("features")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }
                }}
                className="hover:text-blue-600"
              >
                Features
              </Link>

              <Link
                to="/#work"
                onClick={(event) => {
                  if (window.location.pathname === "/") {
                    event.preventDefault();
                    document.getElementById("work")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }
                }}
                className="hover:text-blue-600"
              >
                Working
              </Link>

              <Link
                to="/#dash"
                onClick={(event) => {
                  if (window.location.pathname === "/") {
                    event.preventDefault();
                    document.getElementById("dash")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }
                }}
                className="hover:text-blue-600"
              >
                Dashboard
              </Link>
            </div>
          </div>

          {/* Get Started */}
          <div>
            <h3 className="mb-4 font-bold text-gray-800">Get Started</h3>

            <p className="mb-4 leading-relaxed text-gray-500">
              Start organizing your daily activities and make every day
              productive.
            </p>

            <Link
              to="/register"
              className="inline-block rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
            >
              Join TaskManager
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-gray-200 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © 2026 TaskManager. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
