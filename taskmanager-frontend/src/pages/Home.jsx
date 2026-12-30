import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import photo from "../assets/photo.jpg";
import { getLandingPageContent } from "../services/api";

const defaults = {
  heroBadge: "YOUR PRODUCTIVITY PARTNER",
  heroHeading: "Organize Your Work. Achieve More.",
  heroDescription: "Take control of your daily tasks and stay productive.",
  heroImageUrl: "",
  heroPrimaryButtonText: "Get Started",
  heroSecondaryButtonText: "Login",

  featuresBadge: "OUR FEATURES",
  featuresHeading: "Everything You Need to Stay Productive",
  featuresDescription:
    "Manage your work efficiently with simple and powerful task management features.",
  feature1Icon: "📋",
  feature1Title: "Task Management",
  feature1Description:
    "Create, update, complete, and delete your tasks easily in one place.",
  feature2Icon: "📊",
  feature2Title: "Progress Tracking",
  feature2Description:
    "Monitor your total, completed, and pending tasks through your dashboard.",
  feature3Icon: "🎯",
  feature3Title: "Task Priorities",
  feature3Description:
    "Organize your work with Low, Medium, and High priority levels.",
  feature4Icon: "🔒",
  feature4Title: "Secure Accounts",
  feature4Description:
    "Keep your tasks private with individual accounts and secure login.",

  howItWorksBadge: "HOW IT WORKS",
  howItWorksHeading: "Get Started in Three Simple Steps",
  howItWorksDescription:
    "Start organizing your work and improving your productivity with just a few simple steps.",
  step1Title: "Create Your Account",
  step1Description:
    "Register with your details and verify your email to create your personal TaskManager account.",
  step2Title: "Add Your Tasks",
  step2Description:
    "Create tasks, add descriptions, and assign priorities to organize your daily activities.",
  step3Title: "Track Your Progress",
  step3Description:
    "Complete your tasks and monitor your productivity through your personal dashboard.",

  dashboardBadge: "YOUR DASHBOARD",
  dashboardHeading: "Your Productivity at a Glance",
  dashboardDescription:
    "Keep everything organized in one place. Track your tasks, monitor your progress, and stay on top of your daily goals.",
  dashboardTitle: "Dashboard",
  dashboardWelcomeText: "Welcome back! Here's your task overview.",
  dashboardTagText: "My Tasks",
  totalTasksLabel: "Total Tasks",
  totalTasksValue: "12",
  completedTasksLabel: "Completed",
  completedTasksValue: "8",
  pendingTasksLabel: "Pending",
  pendingTasksValue: "4",
  recentTasksHeading: "Recent Tasks",
  recentTask1Title: "Learn React",
  recentTask1Description: "Complete React practice",
  recentTask1Status: "Completed",
  recentTask2Title: "Build a Project",
  recentTask2Description: "Work on a personal project",
  recentTask2Status: "Pending",
  recentTask3Title: "Practice Coding",
  recentTask3Description: "Improve programming skills",
  recentTask3Status: "Completed",

  ctaHeading: "Ready to Get More Done?",
  ctaDescription:
    "Take control of your daily tasks, stay organized, and achieve your goals. Start your productivity journey with TaskManager today.",
  ctaButtonText: "Create Your Free Account",
  ctaFooterText: "Simple task management. Better productivity.",
};

function Home() {
  const [content, setContent] = useState(defaults);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const data = await getLandingPageContent();

        // Use default content whenever a CMS field is empty.
        const updatedContent = { ...defaults };

        Object.keys(defaults).forEach((key) => {
          if (
            data?.[key] !== null &&
            data?.[key] !== undefined &&
            data[key] !== ""
          ) {
            updatedContent[key] = data[key];
          }
        });

        setContent(updatedContent);
      } catch (error) {
        console.error("Failed to load landing page content:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchContent();
  }, []);

  if (loading) {
    return <p className="p-6 text-center">Loading landing page...</p>;
  }

  const imageUrl = content.heroImageUrl
    ? content.heroImageUrl.startsWith("http")
      ? content.heroImageUrl
      : `http://localhost:5104${content.heroImageUrl}`
    : photo;

  const features = [1, 2, 3, 4];
  const steps = [1, 2, 3];
  const recentTasks = [1, 2, 3];

  return (
    <div
      id="home"
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
    >
      {/* Hero Section */}
      <section
        id="hero"
        className="flex flex-col items-center justify-between gap-8 sm:gap-10 md:flex-row md:gap-12"
      >
        <div className="w-full min-w-0 md:w-1/2">
          <span className="mb-5 inline-block rounded-full bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-600 sm:px-4 sm:text-sm">
            {content.heroBadge}
          </span>

          <h1 className="mb-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:mb-6 md:text-5xl lg:text-6xl">
            {content.heroHeading}
          </h1>

          <p className="mb-7 max-w-lg text-base leading-relaxed text-gray-500 sm:text-lg md:mb-8">
            {content.heroDescription}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              to="/register"
              className="w-full rounded-lg bg-blue-600 px-7 py-3 text-center font-semibold text-white shadow-md transition hover:bg-blue-700 sm:w-auto"
            >
              {content.heroPrimaryButtonText}
            </Link>

            <Link
              to="/login"
              className="rounded-lg border border-gray-300 px-7 py-3 text-center font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              {content.heroSecondaryButtonText}
            </Link>
          </div>

          <p className="mt-6 text-sm text-gray-400">
            Start organizing your tasks and make every day productive.
          </p>
        </div>

        <div className="w-full min-w-0 md:w-1/2">
          <img
            className="h-auto max-h-[500px] w-full rounded-tl-3xl rounded-br-3xl object-cover shadow-xl transition duration-300 hover:-translate-y-1 sm:rounded-tl-4xl sm:rounded-br-4xl"
            src={imageUrl}
            alt="TaskManager productivity workspace"
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mt-12 py-12 sm:mt-16 sm:py-16 lg:mt-20">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {content.featuresBadge}
          </span>

          <h2 className="mt-5 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
            {content.featuresHeading}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            {content.featuresDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {features.map((number) => (
            <div
              key={number}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl">
                {content[`feature${number}Icon`]}
              </div>

              <h3 className="mb-2 text-lg font-bold text-gray-800">
                {content[`feature${number}Title`]}
              </h3>

              <p className="text-sm leading-relaxed text-gray-500">
                {content[`feature${number}Description`]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-12 sm:py-16 lg:py-20">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {content.howItWorksBadge}
          </span>

          <h2 className="mt-5 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
            {content.howItWorksHeading}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            {content.howItWorksDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 lg:gap-8">
          {steps.map((number) => (
            <div
              key={number}
              className="rounded-xl bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 sm:p-8"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
                0{number}
              </div>

              <h3 className="mb-3 text-xl font-bold text-gray-800">
                {content[`step${number}Title`]}
              </h3>

              <p className="leading-relaxed text-gray-500">
                {content[`step${number}Description`]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section id="dashboard-preview" className="py-12 sm:py-16 lg:py-20">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {content.dashboardBadge}
          </span>

          <h2 className="mt-5 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
            {content.dashboardHeading}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            {content.dashboardDescription}
          </p>
        </div>

        <div className="mx-auto w-full max-w-5xl rounded-2xl border border-gray-200 bg-white p-4 shadow-xl sm:p-5 md:p-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800">
                {content.dashboardTitle}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {content.dashboardWelcomeText}
              </p>
            </div>

            <span className="w-fit rounded-lg bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              {content.dashboardTagText}
            </span>
          </div>

          {/* Statistics */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-blue-50 p-5">
              <p className="text-sm font-medium text-blue-600">
                {content.totalTasksLabel}
              </p>
              <h4 className="mt-2 text-3xl font-bold text-gray-800">
                {content.totalTasksValue}
              </h4>
            </div>

            <div className="rounded-xl bg-green-50 p-5">
              <p className="text-sm font-medium text-green-600">
                {content.completedTasksLabel}
              </p>
              <h4 className="mt-2 text-3xl font-bold text-gray-800">
                {content.completedTasksValue}
              </h4>
            </div>

            <div className="rounded-xl bg-orange-50 p-5">
              <p className="text-sm font-medium text-orange-600">
                {content.pendingTasksLabel}
              </p>
              <h4 className="mt-2 text-3xl font-bold text-gray-800">
                {content.pendingTasksValue}
              </h4>
            </div>
          </div>

          {/* Recent Tasks */}
          <div>
            <h4 className="mb-4 text-lg font-bold text-gray-800">
              {content.recentTasksHeading}
            </h4>

            <div className="space-y-3">
              {recentTasks.map((number) => {
                const status =
                  content[`recentTask${number}Status`] || "Pending";
                const completed = status.toLowerCase() === "completed";

                return (
                  <div
                    key={number}
                    className="flex flex-col justify-between gap-2 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h5 className="font-semibold text-gray-800">
                        {content[`recentTask${number}Title`]}
                      </h5>

                      <p className="text-sm text-gray-500">
                        {content[`recentTask${number}Description`]}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                        completed
                          ? "bg-green-100 text-green-600"
                          : "bg-orange-100 text-orange-600"
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section id="cta" className="py-12 sm:py-16">
        <div className="rounded-2xl bg-blue-600 px-5 py-10 text-center shadow-lg sm:px-8 sm:py-12 md:px-16 md:py-16">
          <h2 className="mb-5 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            {content.ctaHeading}
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            {content.ctaDescription}
          </p>

          <Link
            to="/register"
            className="inline-block w-full rounded-lg bg-white px-8 py-3 text-center font-semibold text-blue-600 shadow-md transition hover:bg-blue-50 sm:w-auto"
          >
            {content.ctaButtonText}
          </Link>

          <p className="mt-5 text-sm text-blue-200">{content.ctaFooterText}</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
