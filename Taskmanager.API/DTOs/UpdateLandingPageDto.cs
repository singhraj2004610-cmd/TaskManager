
namespace Taskmanager.API.CMS.DTOs;

public class UpdateLandingPageDto
{
    // =========================
    // Hero Section
    // =========================

    public string HeroBadge { get; set; } = string.Empty;
    public string HeroHeading { get; set; } = string.Empty;
    public string HeroDescription { get; set; } = string.Empty;
    public string HeroImageUrl { get; set; } = string.Empty;
    public string HeroPrimaryButtonText { get; set; } = string.Empty;
    public string HeroSecondaryButtonText { get; set; } = string.Empty;


    // =========================
    // Features Section
    // =========================

    public string FeaturesBadge { get; set; } = string.Empty;
    public string FeaturesHeading { get; set; } = string.Empty;
    public string FeaturesDescription { get; set; } = string.Empty;

    public string Feature1Icon { get; set; } = string.Empty;
    public string Feature1Title { get; set; } = string.Empty;
    public string Feature1Description { get; set; } = string.Empty;

    public string Feature2Icon { get; set; } = string.Empty;
    public string Feature2Title { get; set; } = string.Empty;
    public string Feature2Description { get; set; } = string.Empty;

    public string Feature3Icon { get; set; } = string.Empty;
    public string Feature3Title { get; set; } = string.Empty;
    public string Feature3Description { get; set; } = string.Empty;

    public string Feature4Icon { get; set; } = string.Empty;
    public string Feature4Title { get; set; } = string.Empty;
    public string Feature4Description { get; set; } = string.Empty;


    // =========================
    // How It Works Section
    // =========================

    public string HowItWorksBadge { get; set; } = string.Empty;
    public string HowItWorksHeading { get; set; } = string.Empty;
    public string HowItWorksDescription { get; set; } = string.Empty;

    public string Step1Title { get; set; } = string.Empty;
    public string Step1Description { get; set; } = string.Empty;

    public string Step2Title { get; set; } = string.Empty;
    public string Step2Description { get; set; } = string.Empty;

    public string Step3Title { get; set; } = string.Empty;
    public string Step3Description { get; set; } = string.Empty;


    // =========================
    // Dashboard Preview Section
    // =========================

    public string DashboardBadge { get; set; } = string.Empty;
    public string DashboardHeading { get; set; } = string.Empty;
    public string DashboardDescription { get; set; } = string.Empty;

    public string DashboardTitle { get; set; } = string.Empty;
    public string DashboardWelcomeText { get; set; } = string.Empty;
    public string DashboardTagText { get; set; } = string.Empty;

    public string TotalTasksLabel { get; set; } = string.Empty;
    public string TotalTasksValue { get; set; } = string.Empty;

    public string CompletedTasksLabel { get; set; } = string.Empty;
    public string CompletedTasksValue { get; set; } = string.Empty;

    public string PendingTasksLabel { get; set; } = string.Empty;
    public string PendingTasksValue { get; set; } = string.Empty;

    public string RecentTasksHeading { get; set; } = string.Empty;

    public string RecentTask1Title { get; set; } = string.Empty;
    public string RecentTask1Description { get; set; } = string.Empty;
    public string RecentTask1Status { get; set; } = string.Empty;

    public string RecentTask2Title { get; set; } = string.Empty;
    public string RecentTask2Description { get; set; } = string.Empty;
    public string RecentTask2Status { get; set; } = string.Empty;

    public string RecentTask3Title { get; set; } = string.Empty;
    public string RecentTask3Description { get; set; } = string.Empty;
    public string RecentTask3Status { get; set; } = string.Empty;


    // =========================
    // Action / CTA Section
    // =========================

    public string CtaHeading { get; set; } = string.Empty;
    public string CtaDescription { get; set; } = string.Empty;
    public string CtaButtonText { get; set; } = string.Empty;
    public string CtaFooterText { get; set; } = string.Empty;
}
