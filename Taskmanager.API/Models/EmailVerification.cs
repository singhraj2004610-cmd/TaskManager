
namespace Taskmanager.API.Models;

public class EmailVerification
{
    public int Id { get; set; }

    public string Email { get; set; } = string.Empty;

    public string OtpHash { get; set; } = string.Empty;

    public DateTime ExpiresAt { get; set; }

    public int FailedAttempts { get; set; }

    public DateTime CreatedAt { get; set; }

    public string? FullName { get; set; }

    public string? PhoneNumber { get; set; }

    public string? PasswordHash { get; set; }
    public string Purpose { get; set; } = "Registration";
}
