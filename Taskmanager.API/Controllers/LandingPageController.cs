using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

using Taskmanager.API.Data;
using Taskmanager.API.CMS.Models;
using Taskmanager.API.CMS.DTOs;

namespace Taskmanager.API.Controllers;

[ApiController]
[Route("api/landing-page")]
public class LandingPageController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public LandingPageController(ApplicationDbContext context)
    {
        _context = context;
    }

    // Public API: Get landing page content
    [HttpGet]
    public async Task<IActionResult> GetContent()
    {
        var content = await _context.LandingPageContents.FirstOrDefaultAsync();

        return Ok(content);
    }

    // Admin API: Update landing page content
    [Authorize(Roles = "Admin")]
    [HttpPut]
    public async Task<IActionResult> UpdateContent(
        UpdateLandingPageDto dto)
    {
        var content = await _context.LandingPageContents.FirstOrDefaultAsync();

        if (content == null)
        {
            content = new LandingPageContent();
            _context.LandingPageContents.Add(content);
        }


        // Hero Section
        content.HeroBadge = dto.HeroBadge;
        content.HeroHeading = dto.HeroHeading;
        content.HeroDescription = dto.HeroDescription;
        content.HeroImageUrl = dto.HeroImageUrl;
        content.HeroPrimaryButtonText = dto.HeroPrimaryButtonText;
        content.HeroSecondaryButtonText = dto.HeroSecondaryButtonText;

        // Features Section
        content.FeaturesBadge = dto.FeaturesBadge;
        content.FeaturesHeading = dto.FeaturesHeading;
        content.FeaturesDescription = dto.FeaturesDescription;

        content.Feature1Icon = dto.Feature1Icon;
        content.Feature1Title = dto.Feature1Title;
        content.Feature1Description = dto.Feature1Description;

        content.Feature2Icon = dto.Feature2Icon;
        content.Feature2Title = dto.Feature2Title;
        content.Feature2Description = dto.Feature2Description;

        content.Feature3Icon = dto.Feature3Icon;
        content.Feature3Title = dto.Feature3Title;
        content.Feature3Description = dto.Feature3Description;

        content.Feature4Icon = dto.Feature4Icon;
        content.Feature4Title = dto.Feature4Title;
        content.Feature4Description = dto.Feature4Description;

        // How It Works Section
        content.HowItWorksBadge = dto.HowItWorksBadge;
        content.HowItWorksHeading = dto.HowItWorksHeading;
        content.HowItWorksDescription = dto.HowItWorksDescription;

        content.Step1Title = dto.Step1Title;
        content.Step1Description = dto.Step1Description;

        content.Step2Title = dto.Step2Title;
        content.Step2Description = dto.Step2Description;

        content.Step3Title = dto.Step3Title;
        content.Step3Description = dto.Step3Description;

        // Dashboard Preview Section
        content.DashboardBadge = dto.DashboardBadge;
        content.DashboardHeading = dto.DashboardHeading;
        content.DashboardDescription = dto.DashboardDescription;

        content.DashboardTitle = dto.DashboardTitle;
        content.DashboardWelcomeText = dto.DashboardWelcomeText;
        content.DashboardTagText = dto.DashboardTagText;

        content.TotalTasksLabel = dto.TotalTasksLabel;
        content.TotalTasksValue = dto.TotalTasksValue;

        content.CompletedTasksLabel = dto.CompletedTasksLabel;
        content.CompletedTasksValue = dto.CompletedTasksValue;

        content.PendingTasksLabel = dto.PendingTasksLabel;
        content.PendingTasksValue = dto.PendingTasksValue;

        content.RecentTasksHeading = dto.RecentTasksHeading;

        content.RecentTask1Title = dto.RecentTask1Title;
        content.RecentTask1Description = dto.RecentTask1Description;
        content.RecentTask1Status = dto.RecentTask1Status;

        content.RecentTask2Title = dto.RecentTask2Title;
        content.RecentTask2Description = dto.RecentTask2Description;
        content.RecentTask2Status = dto.RecentTask2Status;

        content.RecentTask3Title = dto.RecentTask3Title;
        content.RecentTask3Description = dto.RecentTask3Description;
        content.RecentTask3Status = dto.RecentTask3Status;

        // Action / CTA Section
        content.CtaHeading = dto.CtaHeading;
        content.CtaDescription = dto.CtaDescription;
        content.CtaButtonText = dto.CtaButtonText;
        content.CtaFooterText = dto.CtaFooterText;


        content.UpdatedAt = DateTime.UtcNow;
        content.UpdatedBy = User.FindFirstValue(ClaimTypes.NameIdentifier);

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Landing page content updated successfully.",
            content
        });
    }

    
// Admin API: Upload Hero Image
[Authorize(Roles = "Admin")]
[HttpPost("upload-hero-image")]
public async Task<IActionResult> UploadHeroImage(IFormFile image)
{
    if (image == null || image.Length == 0)
    {
        return BadRequest(new { message = "Please select an image." });
    }

    // Maximum file size: 5 MB
    if (image.Length > 5 * 1024 * 1024)
    {
        return BadRequest(new { message = "Image size cannot exceed 5 MB." });
    }

    var extension = Path.GetExtension(image.FileName).ToLowerInvariant();

    var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".webp" };

    if (!allowedExtensions.Contains(extension))
    {
        return BadRequest(new
        {
            message = "Only JPG, JPEG, PNG, and WebP images are allowed."
        });
    }

    // Verify the actual image file signature
    await using var imageStream = image.OpenReadStream();

    var header = new byte[12];

    var bytesRead = await imageStream.ReadAsync(
        header.AsMemory(0, header.Length)
    );

    bool isJpeg =
        bytesRead >= 3 &&
        header[0] == 0xFF &&
        header[1] == 0xD8 &&
        header[2] == 0xFF;

    bool isPng =
        bytesRead >= 8 &&
        header[0] == 0x89 &&
        header[1] == 0x50 &&
        header[2] == 0x4E &&
        header[3] == 0x47 &&
        header[4] == 0x0D &&
        header[5] == 0x0A &&
        header[6] == 0x1A &&
        header[7] == 0x0A;

    bool isWebp =
        bytesRead >= 12 &&
        header[0] == 'R' &&
        header[1] == 'I' &&
        header[2] == 'F' &&
        header[3] == 'F' &&
        header[8] == 'W' &&
        header[9] == 'E' &&
        header[10] == 'B' &&
        header[11] == 'P';

    bool validImage =
        (isJpeg && (extension == ".jpg" || extension == ".jpeg")) ||
        (isPng && extension == ".png") ||
        (isWebp && extension == ".webp");

    if (!validImage)
    {
        return BadRequest(new
        {
            message = "The uploaded file is not a valid image or its extension does not match its contents."
        });
    }

    // Generate a unique filename
    var fileName = $"{Guid.NewGuid()}{extension}";

    // Create uploads directory
    var uploadsFolder = Path.Combine(
        Directory.GetCurrentDirectory(),
        "wwwroot",
        "uploads"
    );

    Directory.CreateDirectory(uploadsFolder);

    var filePath = Path.Combine(uploadsFolder, fileName);

    // Reset stream position and save image
    imageStream.Position = 0;

    await using (var fileStream = new FileStream(filePath, FileMode.Create))
    {
        await imageStream.CopyToAsync(fileStream);
    }

    var imageUrl = $"/uploads/{fileName}";

    return Ok(new
    {
        message = "Image uploaded successfully.",
        imageUrl
    });
}

}