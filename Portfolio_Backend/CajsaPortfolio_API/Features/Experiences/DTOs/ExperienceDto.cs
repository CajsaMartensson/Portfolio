namespace CajsaPortfolio_API.Features.Experiences.DTOs;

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
