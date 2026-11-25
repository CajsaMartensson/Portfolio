namespace CajsaPortfolio_API.Features.Overview.DTOs;

public class OverviewResponseDto
{
    public required ProfileInfoDto ProfileInfo { get; set; }

    public List<ExperienceDto> Experiences { get; set; } = [];

    public List<EducationDto> Educations { get; set; } = [];

    public List<ProjectDto> Projects { get; set; } = [];
}

public class ProfileInfoDto
{
    public int Id { get; set; }

    public required string FullName { get; set; }

    public required string Title { get; set; }

    public required string Bio { get; set; }

    public required string Email { get; set; }

    public required string Phone { get; set; }

    public required string Location { get; set; }

    public required string LinkedInUrl { get; set; }

    public required string GitHubUrl { get; set; }

    public required string LiaPeriod1 { get; set; }

    public required string LiaPeriod2 { get; set; }
}

public class ExperienceDto
{
    public int Id { get; set; }

    public required string Role { get; set; }

    public required string Workplace { get; set; }

    public int StartYear { get; set; }

    public int? EndYear { get; set; }

    public bool IsCurrent { get; set; }

    public required string Description { get; set; }

    public string? KeyLearnings { get; set; }
}

public class EducationDto
{
    public int Id { get; set; }

    public required string Program { get; set; }

    public required string School { get; set; }

    public int StartYear { get; set; }

    public int? EndYear { get; set; }

    public required string Description { get; set; }
}

public class ProjectDto
{
    public int Id { get; set; }

    public required string Title { get; set; }

    public required string ShortDescription { get; set; }

    public required string FullDescription { get; set; }

    public required string Technologies { get; set; }

    public string? GitHubUrl { get; set; }

    public string? LiveUrl { get; set; }

    public string? ImageUrl { get; set; }

    public bool IsFeatured { get; set; }
}
