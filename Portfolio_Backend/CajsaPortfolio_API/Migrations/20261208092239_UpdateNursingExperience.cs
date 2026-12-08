using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CajsaPortfolio_API.Migrations
{
    /// <inheritdoc />
    public partial class UpdateNursingExperience : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Experiences",
                keyColumn: "Id",
                keyValue: 1,
                column: "StartYear",
                value: 2024);

            migrationBuilder.InsertData(
                table: "Experiences",
                columns: new[] { "Id", "Description", "EndYear", "IsCurrent", "KeyLearnings", "Role", "StartYear", "Workplace" },
                values: new object[] { 5, "Omvårdnad och patientnära arbete på akutmottagning, parallellt med sjuksköterskeutbildningen.", 2024, false, "Patientbemötande, samarbete, att arbeta under press", "Omvårdnadsassistent, akutmottagning", 2022, "Region Halland" });

            migrationBuilder.InsertData(
                table: "Projects",
                columns: new[] { "Id", "FullDescription", "GitHubUrl", "ImageUrl", "IsFeatured", "LiveUrl", "ShortDescription", "Technologies", "Title" },
                values: new object[] { 1, "Fullstackprojekt utvecklat som ett agilt grupparbete med fokus på teamarbete och versionshantering. Byggt med C#, TypeScript och React, och driftsatt i Azure.", "", null, true, null, "Fullstackprojekt utvecklat som ett agilt grupparbete med fokus på teamarbete och versionshantering. Byggt med C#, TypeScript och React, och driftsatt i Azure.", "C#, .NET, TypeScript, React, Azure, SQL Server, Git", "Ninja Scientists" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Experiences",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.UpdateData(
                table: "Experiences",
                keyColumn: "Id",
                keyValue: 1,
                column: "StartYear",
                value: 2023);
        }
    }
}
