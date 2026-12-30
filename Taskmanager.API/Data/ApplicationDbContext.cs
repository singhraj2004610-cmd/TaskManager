using Taskmanager.API.Enums;
using Microsoft.EntityFrameworkCore;
using Taskmanager.API.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Taskmanager.API.Identity;
using Taskmanager.API.CMS.Models;

namespace Taskmanager.API.Data;

public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<TaskItem> Tasks { get; set; }
    public DbSet<LandingPageContent> LandingPageContents { get; set; }
    public DbSet<EmailVerification> EmailVerifications { get; set; }
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TaskItem>()
         .Property(task => task.Priority)
         .HasDefaultValue(TaskPriority.Medium)
         .HasSentinel((TaskPriority)0);

        modelBuilder.Entity<TaskItem>()
   .HasOne(task => task.User)
   .WithMany()
   .HasForeignKey(task => task.UserId)
   .OnDelete(DeleteBehavior.Cascade);

   modelBuilder.Entity<EmailVerification>()
    .HasIndex(e => e.Email)
    .IsUnique();
    }
}
