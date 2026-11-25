using System.ComponentModel.DataAnnotations;

namespace CajsaPortfolio_Models.Models;

public class Experience
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public required string Role { get; set; }

    [Required, MaxLength(200)]
    public required string Workplace { get; set; }

    public int StartYear { get; set; }

    public int? EndYear { get; set; }

    public bool IsCurrent { get; set; }

    [Required]
    public required string Description { get; set; }

    [MaxLength(1000)]
    public string? KeyLearnings { get; set; }
}
