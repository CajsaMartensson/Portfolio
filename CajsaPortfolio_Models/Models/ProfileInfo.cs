using System.ComponentModel.DataAnnotations;

namespace CajsaPortfolio_Models.Models;

public class ProfileInfo
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public required string FullName { get; set; }

    [Required, MaxLength(200)]
    public required string Title { get; set; }

    [Required]
    public required string Bio { get; set; }

    [Required, EmailAddress, MaxLength(320)]
    public required string Email { get; set; }

    [Required, Phone, MaxLength(50)]
    public required string Phone { get; set; }

    [Required, MaxLength(200)]
    public required string Location { get; set; }

    [Required, Url, MaxLength(500)]
    public required string LinkedInUrl { get; set; }

    [Required, Url, MaxLength(500)]
    public required string GitHubUrl { get; set; }

    [Required, MaxLength(100)]
    public required string LiaPeriod1 { get; set; }

    [Required, MaxLength(100)]
    public required string LiaPeriod2 { get; set; }
}
