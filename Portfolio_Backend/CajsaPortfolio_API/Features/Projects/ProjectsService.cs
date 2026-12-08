using CajsaPortfolio_API.Common.Data;
using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Projects.DTOs;
using Microsoft.EntityFrameworkCore;

namespace CajsaPortfolio_API.Features.Projects;

public class ProjectsService : IProjectsService
{
    private readonly AppDbContext _dbContext;

    public ProjectsService(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<ServiceResult<List<ProjectDto>>> GetProjectsAsync()
    {
        var projects = await _dbContext.Projects
            .AsNoTracking()
            .Select(project => new ProjectDto
            {
                Id = project.Id,
                Title = project.Title,
                ShortDescription = project.ShortDescription,
                FullDescription = project.FullDescription,
                Technologies = project.Technologies,
                GitHubUrl = project.GitHubUrl,
                LiveUrl = project.LiveUrl,
                ImageUrl = project.ImageUrl,
                IsFeatured = project.IsFeatured
            })
            .ToListAsync();

        return ServiceResult<List<ProjectDto>>.Ok(projects);
    }
}
