using Taskmanager.API.Enums;
using Taskmanager.API.Identity;

namespace Taskmanager.API.Models;

public class TaskItem
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string? Description { get; set; }

    public bool IsCompleted { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }

    public DateTime? CompletedAt { get; set; }

    public TaskPriority Priority { get; set; } = TaskPriority.Medium;

    // User ownership
    public string? UserId { get; set; }

    public ApplicationUser? User { get; set; }
}