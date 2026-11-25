using System.ComponentModel.DataAnnotations;

namespace CajsaPortfolio_Models.Models;

public class Project
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public required string Title { get; set; }

    [Required, MaxLength(500)]
    public required string ShortDescription { get; set; }

    [Required]
    public required string FullDescription { get; set; }

    [Required, MaxLength(500)]
    public required string Technologies { get; set; }

    [Url, MaxLength(500)]
    public string? GitHubUrl { get; set; }

    [Url, MaxLength(500)]
    public string? LiveUrl { get; set; }

    [Url, MaxLength(500)]
    public string? ImageUrl { get; set; }

    public bool IsFeatured { get; set; }
}
