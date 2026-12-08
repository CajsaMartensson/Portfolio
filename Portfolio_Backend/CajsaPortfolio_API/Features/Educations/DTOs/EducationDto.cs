namespace CajsaPortfolio_API.Features.Educations.DTOs;

public class EducationDto
{
    public int Id { get; set; }

    public required string Program { get; set; }

    public required string School { get; set; }

    public int StartYear { get; set; }

    public int? EndYear { get; set; }

    public required string Description { get; set; }
}
