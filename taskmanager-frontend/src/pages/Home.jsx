import { Link } from "react-router-dom";
import photo from "../assets/photo.jpg";

function Home() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="flex flex-col items-center justify-between gap-12 md:flex-row">
        {/* Left Content */}
        <div className="w-full md:w-1/2">
          <span className="mb-5 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            YOUR PRODUCTIVITY PARTNER
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Organize Your Work.
            <span className="text-blue-600"> Achieve More.</span>
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-gray-500">
            Manage your daily tasks, track your progress, and stay focused on
            what matters most. Everything you need to stay productive in one
            place.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/register"
              className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="rounded-lg border border-gray-300 px-7 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Login
            </Link>
          </div>

          <p className="mt-6 text-sm text-gray-400">
            Start organizing your tasks and make every day productive.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2">
          <img
            className="h-auto max-h-[500px] w-full rounded-tl-4xl rounded-br-4xl object-cover shadow-xl"
            src={photo}
            alt="TaskManager productivity workspace"
          />
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="mt-20 py-16">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            OUR FEATURES
          </span>

          <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
            Everything You Need to Stay Productive
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Manage your work efficiently with simple and powerful task
            management features.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl">
              📋
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-800">
              Task Management
            </h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Create, update, complete, and delete your tasks easily in one
              place.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-2xl">
              📊
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-800">
              Progress Tracking
            </h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Monitor your total, completed, and pending tasks through your
              dashboard.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100 text-2xl">
              🎯
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-800">
              Task Priorities
            </h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Organize your work with Low, Medium, and High priority levels.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-2xl">
              🔒
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-800">
              Secure Accounts
            </h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Keep your tasks private with individual accounts and secure login.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            HOW IT WORKS
          </span>

          <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
            Get Started in Three Simple Steps
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Start organizing your work and improving your productivity with just
            a few simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <div className="rounded-xl bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
              01
            </div>

            <h3 className="mb-3 text-xl font-bold text-gray-800">
              Create Your Account
            </h3>

            <p className="leading-relaxed text-gray-500">
              Register with your details and verify your email to create your
              personal TaskManager account.
            </p>
          </div>

          {/* Step 2 */}
          <div className="rounded-xl bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
              02
            </div>

            <h3 className="mb-3 text-xl font-bold text-gray-800">
              Add Your Tasks
            </h3>

            <p className="leading-relaxed text-gray-500">
              Create tasks, add descriptions, and assign priorities to organize
              your daily activities.
            </p>
          </div>

          {/* Step 3 */}
          <div className="rounded-xl bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
              03
            </div>

            <h3 className="mb-3 text-xl font-bold text-gray-800">
              Track Your Progress
            </h3>

            <p className="leading-relaxed text-gray-500">
              Complete your tasks and monitor your productivity through your
              personal dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-20">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            YOUR DASHBOARD
          </span>

          <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
            Your Productivity at a Glance
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Keep everything organized in one place. Track your tasks, monitor
            your progress, and stay on top of your daily goals.
          </p>
        </div>

        <div className="mx-auto max-w-5xl rounded-2xl border border-gray-200 bg-white p-5 shadow-xl md:p-8">
          {/* Dashboard Header */}
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800">Dashboard</h3>
              <p className="mt-1 text-sm text-gray-500">
                Welcome back! Here's your task overview.
              </p>
            </div>

            <span className="w-fit rounded-lg bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              My Tasks
            </span>
          </div>

          {/* Statistics */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-blue-50 p-5">
              <p className="text-sm font-medium text-blue-600">Total Tasks</p>
              <h4 className="mt-2 text-3xl font-bold text-gray-800">12</h4>
            </div>

            <div className="rounded-xl bg-green-50 p-5">
              <p className="text-sm font-medium text-green-600">Completed</p>
              <h4 className="mt-2 text-3xl font-bold text-gray-800">8</h4>
            </div>

            <div className="rounded-xl bg-orange-50 p-5">
              <p className="text-sm font-medium text-orange-600">Pending</p>
              <h4 className="mt-2 text-3xl font-bold text-gray-800">4</h4>
            </div>
          </div>

          {/* Sample Tasks */}
          <div>
            <h4 className="mb-4 text-lg font-bold text-gray-800">
              Recent Tasks
            </h4>

            <div className="space-y-3">
              <div className="flex flex-col justify-between gap-2 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center">
                <div>
                  <h5 className="font-semibold text-gray-800">Learn React</h5>
                  <p className="text-sm text-gray-500">
                    Complete React practice
                  </p>
                </div>
                <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-600">
                  Completed
                </span>
              </div>

              <div className="flex flex-col justify-between gap-2 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center">
                <div>
                  <h5 className="font-semibold text-gray-800">
                    Build a Project
                  </h5>
                  <p className="text-sm text-gray-500">
                    Work on a personal project
                  </p>
                </div>
                <span className="w-fit rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
                  Pending
                </span>
              </div>

              <div className="flex flex-col justify-between gap-2 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center">
                <div>
                  <h5 className="font-semibold text-gray-800">
                    Practice Coding
                  </h5>
                  <p className="text-sm text-gray-500">
                    Improve programming skills
                  </p>
                </div>
                <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-600">
                  Completed
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="py-16">
        <div className="rounded-2xl bg-blue-600 px-6 py-16 text-center shadow-lg md:px-16">
          <h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">
            Ready to Get More Done?
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-blue-100">
            Take control of your daily tasks, stay organized, and achieve your
            goals. Start your productivity journey with TaskManager today.
          </p>

          <Link
            to="/register"
            className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 shadow-md transition hover:bg-blue-50"
          >
            Create Your Free Account
          </Link>

          <p className="mt-5 text-sm text-blue-200">
            Simple task management. Better productivity.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
