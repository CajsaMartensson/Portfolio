namespace CajsaPortfolio_API.Features.Profile.DTOs;

public class ProfileDto
{
    public int Id { get; set; }

    public required string FullName { get; set; }

    public required string Title { get; set; }

    public required string Bio { get; set; }

    public required string Email { get; set; }

    public required string Location { get; set; }

    public required string LinkedInUrl { get; set; }

    public required string GitHubUrl { get; set; }

    public required string LiaPeriod1 { get; set; }

    public required string LiaPeriod2 { get; set; }
}
