using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Taskmanager.API.Identity;
using Taskmanager.API.DTOs.Auth;

using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;

using Taskmanager.API.Services;
using Taskmanager.API.Models;
using System.Security.Cryptography;
using Taskmanager.API.Data;
using Microsoft.EntityFrameworkCore;

namespace Taskmanager.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly SignInManager<ApplicationUser> _signInManager;

    private readonly IConfiguration _configuration;
    private readonly IEmailService _emailService;
    private readonly OtpService _otpService;
    private readonly ApplicationDbContext _context;

    public AuthController(
     UserManager<ApplicationUser> userManager,
     SignInManager<ApplicationUser> signInManager,
     IConfiguration configuration,
     IEmailService emailService,
     ApplicationDbContext context,
     OtpService otpService)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _configuration = configuration;
        _emailService = emailService;
        _context = context;
        _otpService = otpService;
    }


    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        var email = dto.Email.Trim().ToLowerInvariant();

        var existingUser = await _userManager.FindByEmailAsync(email);

        if (existingUser != null)
        {
            return BadRequest("An account with this email already exists.");
        }

        var user = new ApplicationUser
        {
            UserName = email,
            Email = email,
            FullName = dto.FullName.Trim(),
            PhoneNumber = dto.PhoneNumber.Trim()
        };

        // Validate the password using ASP.NET Identity rules.
        foreach (var validator in _userManager.PasswordValidators)
        {
            var validationResult = await validator.ValidateAsync(
                _userManager,
                user,
                dto.Password
            );

            if (!validationResult.Succeeded)
            {
                return BadRequest(
                    validationResult.Errors.Select(error => error.Description)
                );
            }
        }

        // Generate a new four-digit OTP.
        var otp = _otpService.GenerateOtp();

        // Find an existing pending registration for this email.
        var verification = await _context.EmailVerifications
            .FirstOrDefaultAsync(e => e.Email == email);

        if (verification == null)
        {
            verification = new EmailVerification
            {
                Email = email
            };

            _context.EmailVerifications.Add(verification);
        }

        // Store the OTP hash, never the actual OTP.
        verification.OtpHash = _otpService.HashOtp(email, otp);
        verification.ExpiresAt = DateTime.UtcNow.AddMinutes(2);
        verification.CreatedAt = DateTime.UtcNow;
        verification.FailedAttempts = 0;
        verification.Purpose = "Registration";

        verification.FullName = user.FullName;
        verification.PhoneNumber = user.PhoneNumber;

        // Hash the password using ASP.NET Identity's password hasher.
        verification.PasswordHash =
            _userManager.PasswordHasher.HashPassword(user, dto.Password);

        await _context.SaveChangesAsync();

        // Send the OTP to the user's email.
        await _emailService.SendEmailAsync(
            email,
            "Task Manager - Email Verification",
            $"Hello {user.FullName},\n\n" +
            $"Your verification code is: {otp}\n\n" +
            "This code expires in 2 minutes.\n\n" +
            "If you did not request this, please ignore this email."
        );

        return Ok("OTP sent successfully. Please check your email.");
    }


    [HttpPost("resend-registration-otp")]
    public async Task<IActionResult> ResendRegistrationOtp(
        ForgotPasswordDto dto)
    {
        var email = dto.Email.Trim().ToLowerInvariant();

        // Check whether an account already exists.
        var existingUser = await _userManager.FindByEmailAsync(email);

        if (existingUser != null)
        {
            return BadRequest("An account with this email already exists.");
        }

        // Find the pending registration.
        var verification = await _context.EmailVerifications
            .FirstOrDefaultAsync(e =>
                e.Email == email &&
                e.Purpose == "Registration");


        if (verification == null)
        {
            return BadRequest("No pending registration found. Please register again.");
        }

        // Generate a new six-digit OTP.
        var otp = _otpService.GenerateOtp();

        // Update the OTP hash and expiration.
        verification.OtpHash = _otpService.HashOtp(email, otp);
        verification.ExpiresAt = DateTime.UtcNow.AddMinutes(2);
        verification.CreatedAt = DateTime.UtcNow;
        verification.FailedAttempts = 0;

        await _context.SaveChangesAsync();

        // Send the new OTP.
        await _emailService.SendEmailAsync(
            email,
            "Task Manager - Email Verification",
            $"Your new verification code is: {otp}\n\n" +
            "This code expires in 2 minutes."
        );

        return Ok("A new verification OTP has been sent.");
    }



    [HttpPost("verify-email")]
    public async Task<IActionResult> VerifyEmail(VerifyEmailOtpDto dto)
    {
        var email = dto.Email.Trim().ToLowerInvariant();

        // Find the pending registration.
        var verification = await _context.EmailVerifications
            .FirstOrDefaultAsync(e => e.Email == email);

        if (verification == null)
        {
            return BadRequest("No pending registration found.");
        }

        if (verification.Purpose != "Registration")
        {
            return BadRequest("Invalid OTP request.");
        }

        // Check OTP expiration.
        if (verification.ExpiresAt <= DateTime.UtcNow)
        {
            _context.EmailVerifications.Remove(verification);
            await _context.SaveChangesAsync();

            return BadRequest("OTP has expired. Please register again.");
        }

        // Allow a maximum of five incorrect attempts.
        if (verification.FailedAttempts >= 5)
        {
            return BadRequest("Too many incorrect attempts. Please register again.");
        }

        // Hash the submitted OTP.
        var submittedHash = _otpService.HashOtp(email, dto.Otp);

        var expectedBytes = Convert.FromBase64String(verification.OtpHash);
        var submittedBytes = Convert.FromBase64String(submittedHash);

        // Compare hashes safely.
        if (!CryptographicOperations.FixedTimeEquals(
            expectedBytes,
            submittedBytes))
        {
            verification.FailedAttempts++;
            await _context.SaveChangesAsync();

            return BadRequest("Invalid OTP.");
        }

        // Make sure the email has not already been registered.
        var existingUser = await _userManager.FindByEmailAsync(email);

        if (existingUser != null)
        {
            _context.EmailVerifications.Remove(verification);
            await _context.SaveChangesAsync();

            return BadRequest("An account with this email already exists.");
        }

        // Create the actual user account.
        var user = new ApplicationUser
        {
            UserName = email,
            Email = email,
            FullName = verification.FullName!,
            PhoneNumber = verification.PhoneNumber,
            PasswordHash = verification.PasswordHash,
            EmailConfirmed = true
        };

        var result = await _userManager.CreateAsync(user);

        if (!result.Succeeded)
        {
            return BadRequest(
                result.Errors.Select(error => error.Description)
            );
        }

        var roleResult = await _userManager.AddToRoleAsync(user, "User");

        if (!roleResult.Succeeded)
        {
            await _userManager.DeleteAsync(user);

            return BadRequest(
                roleResult.Errors.Select(error => error.Description)
            );
        }

        // Delete the pending verification after successful registration.
        _context.EmailVerifications.Remove(verification);
        await _context.SaveChangesAsync();

        await _emailService.SendEmailAsync(
            email,
            "Welcome to Task Manager!",
            $"Hello {user.FullName},\n\n" +
            "Congratulations! Your Task Manager account has been created successfully.\n\n" +
            "You can now log in and start managing your tasks.\n\n" +
            "Thank you for joining us!"
        );

        return Ok("Email verified and account created successfully.");
    }



    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        var user = await _userManager.FindByEmailAsync(dto.Email);

        if (user == null)
        {
            return Unauthorized("Invalid email or password.");
        }

        var result = await _signInManager.CheckPasswordSignInAsync(
            user,
            dto.Password,
            lockoutOnFailure: true
        );

        if (!result.Succeeded)
        {
            return Unauthorized("Invalid email or password.");
        }

        var token = await GenerateJwtToken(user);

        var response = new AuthResponseDto
        {
            Token = token,
            ExpiresAt = DateTime.UtcNow.AddHours(1),
            Email = user.Email!
        };

        return Ok(response);
    }

    [HttpPost("forgot-password")]
    public async Task<IActionResult> ForgotPassword(
    ForgotPasswordDto dto)
    {
        var email = dto.Email.Trim().ToLowerInvariant();

        // Find the registered user.
        var user = await _userManager.FindByEmailAsync(email);

        // Do not reveal whether an email is registered.
        if (user == null)
        {
            return Ok(
                "If an account exists, a password reset OTP will be sent."
            );
        }

        // Find an existing pending password-reset request.
        var verification = await _context.EmailVerifications
            .FirstOrDefaultAsync(e =>
                e.Email == email &&
                e.Purpose == "PasswordReset");

        if (verification == null)
        {
            verification = new EmailVerification
            {
                Email = email,
                Purpose = "PasswordReset"
            };

            _context.EmailVerifications.Add(verification);
        }

        // Generate a new six-digit OTP.
        var otp = _otpService.GenerateOtp();

        verification.OtpHash = _otpService.HashOtp(email, otp);
        var expiresAt = DateTime.UtcNow.AddSeconds(40);

        verification.ExpiresAt = expiresAt;
        verification.CreatedAt = DateTime.UtcNow;
        verification.FailedAttempts = 0;
        verification.Purpose = "PasswordReset";

        // Save the pending password-reset request.
        await _context.SaveChangesAsync();

        // Send the OTP to the user's email.
        await _emailService.SendEmailAsync(
            email,
            "Task Manager - Password Reset",
            $"Hello {user.FullName},\n\n" +
            $"Your password reset code is: {otp}\n\n" +
            "This code expires in 40 seconds.\n\n" +
            "If you did not request this, please ignore this email."
        );

        return Ok(new
        {
            message = "If an account exists, a password reset OTP will be sent.",
            expiresAt = expiresAt
        });
    }

   
[HttpPost("resend-reset-otp")]
public async Task<IActionResult> ResendResetOtp(ForgotPasswordDto dto)
{
    DateTime? resendExpiresAt = null;

    var email = dto.Email.Trim().ToLowerInvariant();

    var user = await _userManager.FindByEmailAsync(email);

    if (user != null)
    {
        var verification = await _context.EmailVerifications
            .FirstOrDefaultAsync(e =>
                e.Email == email &&
                e.Purpose == "PasswordReset");

        if (verification != null)
        {
            var otp = _otpService.GenerateOtp();

            verification.OtpHash = _otpService.HashOtp(email, otp);

            resendExpiresAt = DateTime.UtcNow.AddSeconds(40);

            verification.ExpiresAt = resendExpiresAt.Value;
            verification.CreatedAt = DateTime.UtcNow;
            verification.FailedAttempts = 0;

            await _context.SaveChangesAsync();

            await _emailService.SendEmailAsync(
                email,
                "Task Manager - Password Reset OTP",
                $"Your new password reset code is: {otp}\n\n" +
                "This code expires in 40 seconds."
            );
        }
    }

    return Ok(new
    {
        message = "If an account and pending password reset exist, a new OTP has been sent.",
        expiresAt = resendExpiresAt
    });
}


    [HttpPost("verify-reset-otp")]
    public async Task<IActionResult> VerifyResetOtp(
    VerifyResetOtpDto dto)
    {
        var email = dto.Email.Trim().ToLowerInvariant();

        // Find the pending password-reset request.
        var verification = await _context.EmailVerifications
    .FirstOrDefaultAsync(e =>
    e.Email == email &&
    e.Purpose == "PasswordReset");

        if (verification == null)
        {
            return BadRequest("No pending password reset found.");
        }

        // Check OTP expiration.
        if (verification.ExpiresAt <= DateTime.UtcNow)
        {
            _context.EmailVerifications.Remove(verification);
            await _context.SaveChangesAsync();

            return BadRequest("OTP has expired. Please request a new one.");
        }

        // Allow a maximum of five incorrect attempts.
        if (verification.FailedAttempts >= 5)
        {
            return BadRequest(
                "Too many incorrect attempts. Please request a new OTP."
            );
        }

        // Hash the submitted OTP.
        var submittedHash = _otpService.HashOtp(email, dto.Otp);

        var expectedBytes = Convert.FromBase64String(
            verification.OtpHash
        );

        var submittedBytes = Convert.FromBase64String(
            submittedHash
        );

        // Compare hashes safely.
        if (!CryptographicOperations.FixedTimeEquals(
            expectedBytes,
            submittedBytes))
        {
            verification.FailedAttempts++;
            await _context.SaveChangesAsync();

            return BadRequest("Invalid OTP.");
        }

        // Find the user account.
        var user = await _userManager.FindByEmailAsync(email);

        if (user == null)
        {
            return BadRequest("User account not found.");
        }

        // Generate a secure ASP.NET Identity password-reset token.
        var resetToken = await _userManager.GeneratePasswordResetTokenAsync(user);

        // Delete the OTP record so it cannot be reused.
        _context.EmailVerifications.Remove(verification);
        await _context.SaveChangesAsync();

        // Return the reset token to the frontend.
        return Ok(new
        {
            message = "OTP verified successfully.",
            resetToken = resetToken
        });
    }

    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword(
    ResetPasswordDto dto)
    {
        var email = dto.Email.Trim().ToLowerInvariant();

        // Find the user account.
        var user = await _userManager.FindByEmailAsync(email);

        if (user == null)
        {
            return BadRequest("Invalid password reset request.");
        }

        // Reset the password using ASP.NET Identity.
        var result = await _userManager.ResetPasswordAsync(
            user,
            dto.ResetToken,
            dto.NewPassword
        );

        if (!result.Succeeded)
        {
            return BadRequest(
                result.Errors.Select(error => error.Description)
            );
        }

        return Ok("Password has been reset successfully. You can now log in.");
    }


    [HttpPost("profile/change-password")]
    [Authorize]
    public async Task<IActionResult> ChangeProfilePassword(
        ChangeProfilePasswordDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var user = await _userManager.FindByIdAsync(userId!);

        if (user == null)
            return Unauthorized("User account not found.");

        var result = await _userManager.ChangePasswordAsync(
            user,
            dto.CurrentPassword,
            dto.NewPassword
        );

        if (!result.Succeeded)
        {
            return BadRequest(
                result.Errors.Select(error => error.Description)
            );
        }

        return Ok("Your password has been changed successfully.");
    }


    [HttpGet("me")]
    [Authorize]

    public async Task<IActionResult> GetCurrentUser()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var user = await _userManager.FindByIdAsync(userId!);

        if (user == null)
        {
            return NotFound("User not found.");
        }

        var roles = await _userManager.GetRolesAsync(user);

        return Ok(new
        {
            user.Id,
            user.FullName,
            user.Email,
            user.PhoneNumber,
            Roles = roles
        });
    }


[HttpPut("profile")]
[Authorize]
public async Task<IActionResult> UpdateProfile(UpdateProfileDto dto)
{
    var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

    var user = await _userManager.FindByIdAsync(userId!);

    if (user == null)
        return Unauthorized("User account not found.");

    user.FullName = dto.FullName.Trim();

    user.PhoneNumber = string.IsNullOrWhiteSpace(dto.PhoneNumber)
        ? null
        : dto.PhoneNumber.Trim();

    var result = await _userManager.UpdateAsync(user);

    if (!result.Succeeded)
    {
        return BadRequest(
            result.Errors.Select(error => error.Description)
        );
    }

    var roles = await _userManager.GetRolesAsync(user);

    return Ok(new
    {
        user.Id,
        user.FullName,
        user.Email,
        user.PhoneNumber,
        Roles = roles
    });
}


    private async Task<string> GenerateJwtToken(ApplicationUser user)
    {
        var jwtKey = _configuration["Jwt:Key"]!;
        var issuer = _configuration["Jwt:Issuer"];
        var audience = _configuration["Jwt:Audience"];

        var securityKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwtKey)
        );

        var credentials = new SigningCredentials(
            securityKey,
            SecurityAlgorithms.HmacSha256
        );

        // Get the roles assigned to this user.
        var roles = await _userManager.GetRolesAsync(user);

        var securityStamp = await _userManager.GetSecurityStampAsync(user);

        var claims = new List<Claim>
    {
        new Claim(ClaimTypes.NameIdentifier, user.Id),
        new Claim(ClaimTypes.Email, user.Email!),
        new Claim(
        "AspNet.Identity.SecurityStamp",
        user.SecurityStamp!
    )
    };

        // Add each role to the JWT claims.
        foreach (var role in roles)
        {
            claims.Add(new Claim(ClaimTypes.Role, role));
        }

        var token = new JwtSecurityToken(
            issuer: issuer,
            audience: audience,
            claims: claims,
            expires: DateTime.UtcNow.AddHours(1),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}