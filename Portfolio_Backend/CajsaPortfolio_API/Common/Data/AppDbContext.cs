using CajsaPortfolio_Models.Models;
using Microsoft.EntityFrameworkCore;

namespace CajsaPortfolio_API.Common.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Experience> Experiences { get; set; }

    public DbSet<Education> Educations { get; set; }

    public DbSet<Project> Projects { get; set; }

    public DbSet<ProfileInfo> ProfileInfos { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<ProfileInfo>().HasData(new ProfileInfo
        {
            Id = 1,
            FullName = "Cajsa Mårtensson",
            Title = "Systemutvecklare .NET Student",
            Bio = "Studerar till systemutvecklare med inriktning .NET på Campus Varberg och söker LIA. Har tidigare bakgrund som sjuksköterska på akuten och brinner för kombinationen av problemlösning och att bygga robusta system som gör verklig nytta.",
            Email = "cajsa.maartensson@gmail.com",
            Location = "Varberg, Sverige",
            LinkedInUrl = "https://linkedin.com/in/cajsa-mårtensson",
            GitHubUrl = "https://github.com/CajsaMartensson",
            LiaPeriod1 = "v. 45 2026 – v. 7 2027",
            LiaPeriod2 = "v. 8 2027 – v. 17 2027"
        });

        modelBuilder.Entity<Project>().HasData(new Project
        {
            Id = 1,
            Title = "Ninja Scientists",
            ShortDescription = "Fullstackprojekt utvecklat som ett agilt grupparbete med fokus på teamarbete och versionshantering. Byggt med C#, TypeScript och React, och driftsatt i Azure.",
            FullDescription = "Fullstackprojekt utvecklat som ett agilt grupparbete med fokus på teamarbete och versionshantering. Byggt med C#, TypeScript och React, och driftsatt i Azure.",
            Technologies = "C#, .NET, TypeScript, React, Azure, SQL Server, Git",
            GitHubUrl = "",
            LiveUrl = null,
            ImageUrl = null,
            IsFeatured = true
        }, new Project
        {
            Id = 2,
            Title = "GymLog",
            ShortDescription = "Mobilapp för att logga träningspass och följa min progression över tid. Byggd med React Native och Expo, med ett C#-API, Entity Framework och SQLite för lagring.",
            FullDescription = "Mobilapp för att logga träningspass och följa min progression över tid. Byggd med React Native och Expo, med ett C#-API, Entity Framework och SQLite för lagring.",
            Technologies = "React Native, Expo, TypeScript, C#, .NET, Entity Framework, SQLite",
            GitHubUrl = "https://github.com/CajsaMartensson/GymLog",
            LiveUrl = null,
            ImageUrl = null,
            IsFeatured = true
        });

        modelBuilder.Entity<Experience>().HasData(
            new Experience
            {
                Id = 1,
                Role = "Sjuksköterska, akutmottagning",
                Workplace = "Region Halland",
                StartYear = 2024,
                EndYear = 2026,
                IsCurrent = false,
                Description = "Medicin och omvårdnad på akutmottagning i högt tempo.",
                KeyLearnings = "Stresshantering, teamarbete, problemlösning"
            },
            new Experience
            {
                Id = 2,
                Role = "Receptionist",
                Workplace = "Apelviken",
                StartYear = 2026,
                EndYear = null,
                IsCurrent = true,
                Description = "Extrajobb med mycket kundbemötande och hantering av bokningssystem.",
                KeyLearnings = "Kundbemötande, systemvana, service"
            },
            new Experience
            {
                Id = 3,
                Role = "Medarbetare",
                Workplace = "Circle K",
                StartYear = 2022,
                EndYear = 2022,
                IsCurrent = false,
                Description = "Kassahantering och kundbemötande.",
                KeyLearnings = "Kundservice, ansvarstagande"
            },
            new Experience
            {
                Id = 4,
                Role = "Medarbetare",
                Workplace = "McDonald's",
                StartYear = 2018,
                EndYear = 2022,
                IsCurrent = false,
                Description = "Stresshantering och samarbete i team.",
                KeyLearnings = "Stresstålighet, samarbete"
            },
            new Experience
            {
                Id = 5,
                Role = "Omvårdnadsassistent, akutmottagning",
                Workplace = "Region Halland",
                StartYear = 2022,
                EndYear = 2024,
                IsCurrent = false,
                Description = "Omvårdnad och patientnära arbete på akutmottagning, parallellt med sjuksköterskeutbildningen.",
                KeyLearnings = "Patientbemötande, samarbete, att arbeta under press"
            });

        modelBuilder.Entity<Education>().HasData(
            new Education
            {
                Id = 1,
                Program = "Systemutvecklare .NET",
                School = "Campus Varberg",
                StartYear = 2025,
                EndYear = null,
                Description = "C#, .NET, databaser, React, TypeScript och agila metoder."
            },
            new Education
            {
                Id = 2,
                Program = "Sjuksköterskeutbildning",
                School = "Högskolan i Borås",
                StartYear = 2021,
                EndYear = 2024,
                Description = "Kandidatexamen i omvårdnad."
            },
            new Education
            {
                Id = 3,
                Program = "Samhällsvetenskapsprogrammet (Beteende)",
                School = "Lerums gymnasium",
                StartYear = 2018,
                EndYear = 2021,
                Description = "Beteendevetenskap och kommunikation."
            });
    }
}
