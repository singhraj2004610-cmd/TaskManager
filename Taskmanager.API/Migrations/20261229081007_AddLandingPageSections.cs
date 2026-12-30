using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Taskmanager.API.Migrations
{
    /// <inheritdoc />
    public partial class AddLandingPageSections : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "CompletedTasksLabel",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CompletedTasksValue",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CtaButtonText",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CtaDescription",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CtaFooterText",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CtaHeading",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DashboardBadge",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DashboardDescription",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DashboardHeading",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DashboardTagText",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DashboardTitle",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DashboardWelcomeText",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature1Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature1Icon",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature1Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature2Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature2Icon",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature2Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature3Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature3Icon",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature3Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature4Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature4Icon",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Feature4Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "FeaturesBadge",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "FeaturesDescription",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "FeaturesHeading",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "HowItWorksBadge",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "HowItWorksDescription",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "HowItWorksHeading",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PendingTasksLabel",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PendingTasksValue",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask1Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask1Status",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask1Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask2Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask2Status",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask2Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask3Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask3Status",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTask3Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "RecentTasksHeading",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Step1Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Step1Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Step2Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Step2Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Step3Description",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Step3Title",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "TotalTasksLabel",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "TotalTasksValue",
                table: "LandingPageContents",
                type: "text",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CompletedTasksLabel",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "CompletedTasksValue",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "CtaButtonText",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "CtaDescription",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "CtaFooterText",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "CtaHeading",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "DashboardBadge",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "DashboardDescription",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "DashboardHeading",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "DashboardTagText",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "DashboardTitle",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "DashboardWelcomeText",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature1Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature1Icon",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature1Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature2Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature2Icon",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature2Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature3Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature3Icon",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature3Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature4Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature4Icon",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Feature4Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "FeaturesBadge",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "FeaturesDescription",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "FeaturesHeading",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "HowItWorksBadge",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "HowItWorksDescription",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "HowItWorksHeading",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "PendingTasksLabel",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "PendingTasksValue",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask1Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask1Status",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask1Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask2Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask2Status",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask2Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask3Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask3Status",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTask3Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "RecentTasksHeading",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Step1Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Step1Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Step2Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Step2Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Step3Description",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "Step3Title",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "TotalTasksLabel",
                table: "LandingPageContents");

            migrationBuilder.DropColumn(
                name: "TotalTasksValue",
                table: "LandingPageContents");
        }
    }
}
