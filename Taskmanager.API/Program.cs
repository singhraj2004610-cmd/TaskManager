
using Microsoft.EntityFrameworkCore;
using Taskmanager.API.Data;
using Taskmanager.API.Middleware;
using Microsoft.AspNetCore.Identity;
using Taskmanager.API.Identity;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Taskmanager.API.Settings;
using Taskmanager.API.Services;
using Taskmanager.API.CMS.Models;
using System.Security.Claims;
var builder = WebApplication.CreateBuilder(args);
var jwtKey = builder.Configuration["Jwt:Key"];
var jwtIssuer = builder.Configuration["Jwt:Issuer"];
var jwtAudience = builder.Configuration["Jwt:Audience"];

if (string.IsNullOrWhiteSpace(jwtKey) ||
    string.IsNullOrWhiteSpace(jwtIssuer) ||
    string.IsNullOrWhiteSpace(jwtAudience))
{
    throw new InvalidOperationException(
        "JWT configuration is incomplete. Check Jwt:Key, Jwt:Issuer, and Jwt:Audience."
    );
}

// Add services to the container.

builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactFrontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("DefaultConnection")
    ));

builder.Services
.AddIdentityCore<ApplicationUser>(options =>
{
    // Password requirements
    options.Password.RequiredLength = 8;
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireUppercase = true;
    options.Password.RequireNonAlphanumeric = false;

    // Account lockout settings
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(5);
    options.Lockout.MaxFailedAccessAttempts = 5;
    options.Lockout.AllowedForNewUsers = true;
})
 .AddRoles<IdentityRole>()
.AddEntityFrameworkStores<ApplicationDbContext>()
.AddSignInManager()
.AddDefaultTokenProviders();

builder.Services.AddOpenApi();
builder.Services.AddSwaggerGen();

builder.Services
    .AddAuthentication(options =>
    {
        options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
        options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    })
   .AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,

        ValidIssuer = jwtIssuer,
        ValidAudience = jwtAudience,

        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwtKey!)
        ),

        ClockSkew = TimeSpan.Zero
    };

    options.Events = new JwtBearerEvents
    {
        OnTokenValidated = async context =>
        {
            var userManager = context.HttpContext.RequestServices
                .GetRequiredService<UserManager<ApplicationUser>>();

            var userId = context.Principal?
                .FindFirst(ClaimTypes.NameIdentifier)?.Value;

            var tokenSecurityStamp = context.Principal?
                .FindFirst("AspNet.Identity.SecurityStamp")?.Value;

            var user = userId == null
                ? null
                : await userManager.FindByIdAsync(userId);

            if (user == null ||
                string.IsNullOrEmpty(tokenSecurityStamp) ||
                !string.Equals(
                    tokenSecurityStamp,
                    user.SecurityStamp,
                    StringComparison.Ordinal))
            {
                context.Fail(
                    "Your session is no longer valid. Please log in again."
                );
            }
        }
    };
});

builder.Services.Configure<EmailSettings>(
builder.Configuration.GetSection("EmailSettings"));

builder.Services.AddScoped<IEmailService, EmailService>();
builder.Services.AddScoped<OtpService>();


var app = builder.Build();

// Handle application exceptions
app.UseMiddleware<ExceptionMiddleware>();

// Redirect HTTP requests to HTTPS when HTTPS is configured
app.UseHttpsRedirection();

// Enable requests from the React frontend
app.UseCors("ReactFrontend");

// Serve uploaded images from wwwroot
app.UseStaticFiles();


using (var scope = app.Services.CreateScope())
{
    var roleManager = scope.ServiceProvider
        .GetRequiredService<RoleManager<IdentityRole>>();

    string[] roles = { "User", "Admin" };

    foreach (var role in roles)
    {
        if (!await roleManager.RoleExistsAsync(role))
        {
            await roleManager.CreateAsync(new IdentityRole(role));
        }
    }
    var userManager = scope.ServiceProvider
     .GetRequiredService<UserManager<ApplicationUser>>();

    var adminEmail = app.Configuration["Admin:Email"];
    var adminPassword = app.Configuration["Admin:Password"];

    if (string.IsNullOrWhiteSpace(adminEmail) ||
        string.IsNullOrWhiteSpace(adminPassword))
    {
        throw new InvalidOperationException(
            "Admin configuration is incomplete. Check Admin:Email and Admin:Password in appsettings.json."
        );
    }

    var adminUser = await userManager.FindByEmailAsync(adminEmail);

    if (adminUser == null)
    {
        adminUser = new ApplicationUser
        {
            FullName = "Administrator",
            UserName = adminEmail,
            Email = adminEmail,
            EmailConfirmed = true
        };

        var createResult = await userManager.CreateAsync(
            adminUser,
            adminPassword
        );

        if (!createResult.Succeeded)
        {
            var errors = string.Join(
                ", ",
                createResult.Errors.Select(error => error.Description)
            );

            throw new InvalidOperationException(
                $"Failed to create seeded Admin account: {errors}"
            );
        }
    }

    if (!await userManager.IsInRoleAsync(adminUser, "Admin"))
    {
        var roleResult = await userManager.AddToRoleAsync(adminUser, "Admin");

        if (!roleResult.Succeeded)
        {
            throw new InvalidOperationException(
                "Failed to assign the Admin role to the seeded Admin account."
            );
        }
    }

    var dbContext = scope.ServiceProvider
    .GetRequiredService<ApplicationDbContext>();

    var landingPageContent =
      await dbContext.LandingPageContents.FirstOrDefaultAsync();

    if (landingPageContent == null)
    {
        landingPageContent = new LandingPageContent();

        dbContext.LandingPageContents.Add(landingPageContent);
    }
    else
    {
        var defaultContent = new LandingPageContent();

        var properties = typeof(LandingPageContent).GetProperties();

        foreach (var property in properties)
        {
            if (property.PropertyType == typeof(string) &&
                property.CanWrite &&
                property.Name != nameof(LandingPageContent.UpdatedBy))
            {
                var currentValue =
                    property.GetValue(landingPageContent) as string;

                if (string.IsNullOrWhiteSpace(currentValue))
                {
                    property.SetValue(
                        landingPageContent,
                        property.GetValue(defaultContent)
                    );
                }
            }
        }
    }

    await dbContext.SaveChangesAsync();
}

app.MapGet("/api/health/database", async (ApplicationDbContext dbContext) =>
{
    var canConnect = await dbContext.Database.CanConnectAsync();

    return canConnect
        ? Results.Ok("Database connection successful!")
        : Results.Problem("Database connection failed.");
});

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
