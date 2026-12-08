using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Educations.DTOs;

namespace CajsaPortfolio_API.Features.Educations;

public interface IEducationsService
{
    Task<ServiceResult<List<EducationDto>>> GetEducationsAsync();
}
