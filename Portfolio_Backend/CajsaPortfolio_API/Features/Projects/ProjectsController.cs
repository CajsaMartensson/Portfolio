using CajsaPortfolio_API.Features.Projects.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace CajsaPortfolio_API.Features.Projects;

[ApiController]
[Route("api/projects")]
public class ProjectsController : ControllerBase
{
    private readonly IProjectsService _projectsService;

    public ProjectsController(IProjectsService projectsService)
    {
        _projectsService = projectsService;
    }

    [HttpGet]
    public async Task<ActionResult<List<ProjectDto>>> GetProjectsAsync()
    {
        var result = await _projectsService.GetProjectsAsync();
        return Ok(result.Data ?? []);
    }
}
