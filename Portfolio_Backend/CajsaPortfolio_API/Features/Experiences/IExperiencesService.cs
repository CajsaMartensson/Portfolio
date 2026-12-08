using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Experiences.DTOs;

namespace CajsaPortfolio_API.Features.Experiences;

public interface IExperiencesService
{
    Task<ServiceResult<List<ExperienceDto>>> GetExperiencesAsync();
}
