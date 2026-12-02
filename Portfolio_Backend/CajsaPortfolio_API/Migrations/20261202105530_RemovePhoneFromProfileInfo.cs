using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CajsaPortfolio_API.Migrations
{
    /// <inheritdoc />
    public partial class RemovePhoneFromProfileInfo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Phone",
                table: "ProfileInfos");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Phone",
                table: "ProfileInfos",
                type: "nvarchar(50)",
                maxLength: 50,
                nullable: false,
                defaultValue: "");

        }
    }
}
