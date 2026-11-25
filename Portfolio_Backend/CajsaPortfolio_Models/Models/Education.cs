using System.ComponentModel.DataAnnotations;

namespace CajsaPortfolio_Models.Models;

public class Education
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public required string Program { get; set; }

    [Required, MaxLength(200)]
    public required string School { get; set; }

    public int StartYear { get; set; }

    public int? EndYear { get; set; }

    [Required]
    public required string Description { get; set; }
}
