using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CajsaPortfolio_API.Migrations
{
    /// <inheritdoc />
    public partial class AddGymLogProject : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Projects",
                columns: new[] { "Id", "FullDescription", "GitHubUrl", "ImageUrl", "IsFeatured", "LiveUrl", "ShortDescription", "Technologies", "Title" },
                values: new object[] { 2, "Mobilapp för att logga träningspass och följa min progression över tid. Byggd med React Native och Expo, med ett C#-API, Entity Framework och SQLite för lagring.", "https://github.com/CajsaMartensson/GymLog", null, true, null, "Mobilapp för att logga träningspass och följa min progression över tid. Byggd med React Native och Expo, med ett C#-API, Entity Framework och SQLite för lagring.", "React Native, Expo, TypeScript, C#, .NET, Entity Framework, SQLite", "GymLog" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 2);
        }
    }
}
