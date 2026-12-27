using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Taskmanager.API.Migrations
{
    /// <inheritdoc />
    public partial class SetDefaultTaskPriorityToMedium : Migration
    {
        /// <inheritdoc />
       protected override void Up(MigrationBuilder migrationBuilder)
{
    migrationBuilder.AlterColumn<int>(
        name: "Priority",
        table: "Tasks",
        type: "integer",
        nullable: false,
        defaultValue: 2,
        oldClrType: typeof(int),
        oldType: "integer");

    migrationBuilder.Sql(
        "UPDATE \"Tasks\" SET \"Priority\" = 2 WHERE \"Priority\" = 0;"
    );
}

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "Priority",
                table: "Tasks",
                type: "integer",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "integer",
                oldDefaultValue: 2);
        }
    }
}
