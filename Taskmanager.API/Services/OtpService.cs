
using System.Security.Cryptography;
using System.Text;

namespace Taskmanager.API.Services;

public class OtpService
{
    private readonly IConfiguration _configuration;

    public OtpService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

   public string GenerateOtp()
{
    return RandomNumberGenerator
        .GetInt32(100000, 1000000)
        .ToString();
}

    public string HashOtp(string email, string otp)
    {
        var secret = _configuration["OtpSettings:Secret"]
            ?? throw new InvalidOperationException(
                "OTP secret is not configured.");

        var key = Encoding.UTF8.GetBytes(secret);

        using var hmac = new HMACSHA256(key);

        var data = Encoding.UTF8.GetBytes(
            $"{email.ToLowerInvariant()}:{otp}");

        return Convert.ToBase64String(hmac.ComputeHash(data));
    }
}
