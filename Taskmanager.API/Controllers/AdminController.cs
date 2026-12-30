using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Taskmanager.API.Controllers;

[Authorize(Roles = "Admin")]
[Route("api/[controller]")]
[ApiController]
public class AdminController : ControllerBase
{
    [HttpGet("dashboard")]
public IActionResult GetDashboard()
{
    return Ok(new
    {
        message = "Welcome to the Admin Dashboard!",
        role = "Admin"
    });
}
}