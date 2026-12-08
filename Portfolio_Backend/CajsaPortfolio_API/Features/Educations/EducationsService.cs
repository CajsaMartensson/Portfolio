using CajsaPortfolio_API.Common.Data;
using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Educations.DTOs;
using Microsoft.EntityFrameworkCore;

namespace CajsaPortfolio_API.Features.Educations;

public class EducationsService : IEducationsService
{
    private readonly AppDbContext _dbContext;

    public EducationsService(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<ServiceResult<List<EducationDto>>> GetEducationsAsync()
    {
        var educations = await _dbContext.Educations
            .AsNoTracking()
            .Select(education => new EducationDto
            {
                Id = education.Id,
                Program = education.Program,
                School = education.School,
                StartYear = education.StartYear,
                EndYear = education.EndYear,
                Description = education.Description
            })
            .ToListAsync();

        return ServiceResult<List<EducationDto>>.Ok(educations);
    }
}
