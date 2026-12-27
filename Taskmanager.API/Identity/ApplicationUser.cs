
using Microsoft.AspNetCore.Identity;

namespace Taskmanager.API.Identity;

public class ApplicationUser : IdentityUser
{
    public string FullName { get; set; } = string.Empty;
}
