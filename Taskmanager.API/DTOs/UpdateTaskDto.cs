using System.ComponentModel.DataAnnotations;
using Taskmanager.API.Enums;

namespace Taskmanager.API.DTOs;

public class UpdateTaskDto
{
    [Required]
    [MaxLength(100)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Description { get; set; }

    public bool IsCompleted { get; set; }
    [EnumDataType(typeof(TaskPriority))]
public TaskPriority Priority { get; set; } = TaskPriority.Medium;
}