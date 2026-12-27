using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Taskmanager.API.Migrations
{
    /// <inheritdoc />
    public partial class AddPurposeToEmailVerification : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Purpose",
                table: "EmailVerifications",
                type: "text",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Purpose",
                table: "EmailVerifications");
        }
    }
}
