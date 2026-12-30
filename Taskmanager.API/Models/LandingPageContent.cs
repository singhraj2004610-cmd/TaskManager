
namespace Taskmanager.API.CMS.Models;

public class LandingPageContent
{
    public int Id { get; set; }

    // =========================
    // Hero Section
    // =========================

    public string HeroBadge { get; set; } = "YOUR PRODUCTIVITY PARTNER";
    public string HeroHeading { get; set; } = "Organize Your Work. Achieve More.";
    public string HeroDescription { get; set; } =
        "Manage your daily tasks, track your progress, and stay focused on what matters most.";
    public string HeroImageUrl { get; set; } = "";
    public string HeroPrimaryButtonText { get; set; } = "Get Started";
    public string HeroSecondaryButtonText { get; set; } = "Login";


    // =========================
    // Features Section
    // =========================

    public string FeaturesBadge { get; set; } = "OUR FEATURES";
    public string FeaturesHeading { get; set; } =
        "Everything You Need to Stay Productive";
    public string FeaturesDescription { get; set; } =
        "Manage your work efficiently with simple and powerful task management features.";

    public string Feature1Icon { get; set; } = "📋";
    public string Feature1Title { get; set; } = "Task Management";
    public string Feature1Description { get; set; } =
        "Create, update, complete, and delete your tasks easily in one place.";

    public string Feature2Icon { get; set; } = "📊";
    public string Feature2Title { get; set; } = "Progress Tracking";
    public string Feature2Description { get; set; } =
        "Monitor your total, completed, and pending tasks through your dashboard.";

    public string Feature3Icon { get; set; } = "🎯";
    public string Feature3Title { get; set; } = "Task Priorities";
    public string Feature3Description { get; set; } =
        "Organize your work with Low, Medium, and High priority levels.";

    public string Feature4Icon { get; set; } = "🔒";
    public string Feature4Title { get; set; } = "Secure Accounts";
    public string Feature4Description { get; set; } =
        "Keep your tasks private with individual accounts and secure login.";


    // =========================
    // How It Works Section
    // =========================

    public string HowItWorksBadge { get; set; } = "HOW IT WORKS";
    public string HowItWorksHeading { get; set; } =
        "Get Started in Three Simple Steps";
    public string HowItWorksDescription { get; set; } =
        "Start organizing your work and improving your productivity with just a few simple steps.";

    public string Step1Title { get; set; } = "Create Your Account";
    public string Step1Description { get; set; } =
        "Register with your details and verify your email to create your personal TaskManager account.";

    public string Step2Title { get; set; } = "Add Your Tasks";
    public string Step2Description { get; set; } =
        "Create tasks, add descriptions, and assign priorities to organize your daily activities.";

    public string Step3Title { get; set; } = "Track Your Progress";
    public string Step3Description { get; set; } =
        "Complete your tasks and monitor your productivity through your personal dashboard.";


    // =========================
    // Dashboard Preview Section
    // =========================

    public string DashboardBadge { get; set; } = "YOUR DASHBOARD";
    public string DashboardHeading { get; set; } =
        "Your Productivity at a Glance";
    public string DashboardDescription { get; set; } =
        "Keep everything organized in one place. Track your tasks, monitor your progress, and stay on top of your daily goals.";

    public string DashboardTitle { get; set; } = "Dashboard";
    public string DashboardWelcomeText { get; set; } =
        "Welcome back! Here's your task overview.";
    public string DashboardTagText { get; set; } = "My Tasks";

    public string TotalTasksLabel { get; set; } = "Total Tasks";
    public string TotalTasksValue { get; set; } = "12";

    public string CompletedTasksLabel { get; set; } = "Completed";
    public string CompletedTasksValue { get; set; } = "8";

    public string PendingTasksLabel { get; set; } = "Pending";
    public string PendingTasksValue { get; set; } = "4";

    public string RecentTasksHeading { get; set; } = "Recent Tasks";

    public string RecentTask1Title { get; set; } = "Learn React";
    public string RecentTask1Description { get; set; } = "Complete React practice";
    public string RecentTask1Status { get; set; } = "Completed";

    public string RecentTask2Title { get; set; } = "Build a Project";
    public string RecentTask2Description { get; set; } = "Work on a personal project";
    public string RecentTask2Status { get; set; } = "Pending";

    public string RecentTask3Title { get; set; } = "Practice Coding";
    public string RecentTask3Description { get; set; } = "Improve programming skills";
    public string RecentTask3Status { get; set; } = "Completed";


    // =========================
    // Action / CTA Section
    // =========================

    public string CtaHeading { get; set; } = "Ready to Get More Done?";
    public string CtaDescription { get; set; } =
        "Take control of your daily tasks, stay organized, and achieve your goals. Start your productivity journey with TaskManager today.";

    public string CtaButtonText { get; set; } = "Create Your Free Account";

    public string CtaFooterText { get; set; } =
        "Simple task management. Better productivity.";


    // =========================
    // Audit Information
    // =========================

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public string? UpdatedBy { get; set; }
}
