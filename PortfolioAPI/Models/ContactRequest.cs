using System.ComponentModel.DataAnnotations;

namespace PortfolioAPI.Models;

public class ContactRequest
{
    [Required]
    [StringLength(100)]
    public string Name { get; set; } = "";

    [Required]
    [EmailAddress]
    [StringLength(254)]
    public string Email { get; set; } = "";

    [Required]
    [StringLength(150)]
    public string Subject { get; set; } = "";

    [Required]
    [StringLength(5000, MinimumLength = 10)]
    public string Message { get; set; } = "";
}