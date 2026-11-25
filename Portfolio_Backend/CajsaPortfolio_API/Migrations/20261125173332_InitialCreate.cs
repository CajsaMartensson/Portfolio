using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace CajsaPortfolio_API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Educations",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Program = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    School = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    StartYear = table.Column<int>(type: "int", nullable: false),
                    EndYear = table.Column<int>(type: "int", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Educations", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Experiences",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Role = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Workplace = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    StartYear = table.Column<int>(type: "int", nullable: false),
                    EndYear = table.Column<int>(type: "int", nullable: true),
                    IsCurrent = table.Column<bool>(type: "bit", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    KeyLearnings = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Experiences", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ProfileInfos",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FullName = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Bio = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(320)", maxLength: 320, nullable: false),
                    Phone = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Location = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    LinkedInUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    GitHubUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    LiaPeriod1 = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    LiaPeriod2 = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProfileInfos", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Projects",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    ShortDescription = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    FullDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Technologies = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    GitHubUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    LiveUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    ImageUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    IsFeatured = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Projects", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Educations",
                columns: new[] { "Id", "Description", "EndYear", "Program", "School", "StartYear" },
                values: new object[,]
                {
                    { 1, "C#, .NET, databaser, React, TypeScript och agila metoder.", null, "Systemutvecklare .NET", "Campus Varberg", 2025 },
                    { 2, "Kandidatexamen i omvårdnad.", 2024, "Sjuksköterskeutbildning", "Högskolan i Borås", 2021 },
                    { 3, "Beteendevetenskap och kommunikation.", 2021, "Samhällsvetenskapsprogrammet (Beteende)", "Lerums gymnasium", 2018 }
                });

            migrationBuilder.InsertData(
                table: "Experiences",
                columns: new[] { "Id", "Description", "EndYear", "IsCurrent", "KeyLearnings", "Role", "StartYear", "Workplace" },
                values: new object[,]
                {
                    { 1, "Medicin och omvårdnad på akutmottagning i högt tempo.", 2026, false, "Stresshantering, teamarbete, problemlösning", "Sjuksköterska, akutmottagning", 2023, "Region Halland" },
                    { 2, "Extrajobb med mycket kundbemötande och hantering av bokningssystem.", null, true, "Kundbemötande, systemvana, service", "Receptionist", 2026, "Apelviken" },
                    { 3, "Kassahantering och kundbemötande.", 2022, false, "Kundservice, ansvarstagande", "Medarbetare", 2022, "Circle K" },
                    { 4, "Stresshantering och samarbete i team.", 2022, false, "Stresstålighet, samarbete", "Medarbetare", 2018, "McDonald's" }
                });

            migrationBuilder.InsertData(
                table: "ProfileInfos",
                columns: new[] { "Id", "Bio", "Email", "FullName", "GitHubUrl", "LiaPeriod1", "LiaPeriod2", "LinkedInUrl", "Location", "Phone", "Title" },
                values: new object[] { 1, "Studerar till systemutvecklare med inriktning .NET på Campus Varberg och söker LIA. Har tidigare bakgrund som sjuksköterska på akuten och brinner för kombinationen av problemlösning och att bygga robusta system som gör verklig nytta.", "cajsa.maartensson@gmail.com", "Cajsa Mårtensson", "https://github.com/CajsaMartensson", "v. 45 2026 – v. 7 2027", "v. 8 2027 – v. 17 2027", "https://linkedin.com/in/cajsa-mårtensson", "Varberg, Sverige", "+46766515380", "Systemutvecklare .NET Student" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Educations");

            migrationBuilder.DropTable(
                name: "Experiences");

            migrationBuilder.DropTable(
                name: "ProfileInfos");

            migrationBuilder.DropTable(
                name: "Projects");
        }
    }
}
