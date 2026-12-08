namespace CajsaPortfolio_API.Features.Projects.DTOs;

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
