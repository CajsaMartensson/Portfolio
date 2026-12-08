using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Projects.DTOs;

namespace CajsaPortfolio_API.Features.Projects;

public interface IProjectsService
{
    Task<ServiceResult<List<ProjectDto>>> GetProjectsAsync();
}
