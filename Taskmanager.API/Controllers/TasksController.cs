using Taskmanager.API.DTOs;
using Taskmanager.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Taskmanager.API.Data;
using Taskmanager.API.Enums;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace Taskmanager.API.Controllers;

[Authorize]
[Route("api/[controller]")]
[ApiController]
public class TasksController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public TasksController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllTasks(
     int pageNumber = 1,
     int pageSize = 10,
     bool? isCompleted = null,
     string? search = null,
     string sortOrder = "asc",
     TaskPriority? priority = null)

    {
        if (pageNumber < 1)
        {
            return BadRequest("Page number must be greater than 0.");
        }

        if (pageSize < 1 || pageSize > 100)
        {
            return BadRequest("Page size must be between 1 and 100.");
        }


        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var userTasksQuery = _context.Tasks
     .Where(task => task.UserId == userId);

        var overallTotalCount = await userTasksQuery.CountAsync();

        var completedCount = await userTasksQuery
            .CountAsync(task => task.IsCompleted);

        var pendingCount = await userTasksQuery
            .CountAsync(task => !task.IsCompleted);

        var query = userTasksQuery.AsQueryable();

        if (isCompleted.HasValue)
        {
            query = query.Where(task => task.IsCompleted == isCompleted.Value);
        }

        if (priority.HasValue)
        {
            query = query.Where(task => task.Priority == priority.Value);
        }

        if (!string.IsNullOrWhiteSpace(search))
        {
            query = query.Where(task =>
                EF.Functions.ILike(task.Title, $"%{search}%"));
        }

        var totalCount = await query.CountAsync();

        var totalPages = (int)Math.Ceiling(
            totalCount / (double)pageSize
        );

        // Sorting
        if (string.Equals(sortOrder, "desc", StringComparison.OrdinalIgnoreCase))
        {
            query = query.OrderByDescending(task => task.Id);
        }
        else if (string.Equals(sortOrder, "asc", StringComparison.OrdinalIgnoreCase))
        {
            query = query.OrderBy(task => task.Id);
        }
        else
        {
            return BadRequest("Invalid sort order. Use 'asc' or 'desc'.");
        }
        // Pagination and DTO mapping
        var tasks = await query
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .Select(task => MapToResponseDto(task))
            .ToListAsync();

        return Ok(new
        {
            pageNumber,
            pageSize,
            totalCount,
            overallTotalCount,
            totalPages,
            completedCount,
            pendingCount,
            tasks
        });
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetTaskById(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var task = await _context.Tasks
            .FirstOrDefaultAsync(task => task.Id == id && task.UserId == userId);

        if (task == null)
        {
            return NotFound("Task not found.");
        }

        return Ok(MapToResponseDto(task));
    }

    [HttpPost]
    public async Task<IActionResult> CreateTask(CreateTaskDto dto)
    {

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userId == null)
        {
            return Unauthorized();
        }

        var task = new TaskItem
        {
            Title = dto.Title,
            Description = dto.Description,
            Priority = dto.Priority,
            UserId = userId
        };

        _context.Tasks.Add(task);

        await _context.SaveChangesAsync();

        return CreatedAtAction(
        nameof(GetTaskById),
        new { id = task.Id },
       MapToResponseDto(task)
    );
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTask(int id, UpdateTaskDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var task = await _context.Tasks
            .FirstOrDefaultAsync(task => task.Id == id && task.UserId == userId);

        if (task == null)
        {
            return NotFound("Task not found.");
        }

        task.Title = dto.Title;
        task.Description = dto.Description;
        task.Priority = dto.Priority;

        if (dto.IsCompleted && !task.IsCompleted)
        {
            task.CompletedAt = DateTime.UtcNow;
        }
        else if (!dto.IsCompleted)
        {
            task.CompletedAt = null;
        }

        task.IsCompleted = dto.IsCompleted;
        task.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(MapToResponseDto(task));
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var task = await _context.Tasks
            .FirstOrDefaultAsync(task => task.Id == id && task.UserId == userId);

        if (task == null)
        {
            return NotFound("Task not found.");
        }

        _context.Tasks.Remove(task);

        await _context.SaveChangesAsync();

        return NoContent();
    }
    private static TaskResponseDto MapToResponseDto(TaskItem task)
    {
        return new TaskResponseDto
        {
            Id = task.Id,
            Title = task.Title,
            Description = task.Description,
            IsCompleted = task.IsCompleted,
            CreatedAt = task.CreatedAt,
            UpdatedAt = task.UpdatedAt,
            CompletedAt = task.CompletedAt,
            Priority = task.Priority
        };
    }

}
