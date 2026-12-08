using CajsaPortfolio_API.Common.Data;
using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Experiences.DTOs;
using Microsoft.EntityFrameworkCore;

namespace CajsaPortfolio_API.Features.Experiences;

public class ExperiencesService : IExperiencesService
{
    private readonly AppDbContext _dbContext;

    public ExperiencesService(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<ServiceResult<List<ExperienceDto>>> GetExperiencesAsync()
    {
        var experiences = await _dbContext.Experiences
            .AsNoTracking()
            .Select(experience => new ExperienceDto
            {
                Id = experience.Id,
                Role = experience.Role,
                Workplace = experience.Workplace,
                StartYear = experience.StartYear,
                EndYear = experience.EndYear,
                IsCurrent = experience.IsCurrent,
                Description = experience.Description,
                KeyLearnings = experience.KeyLearnings
            })
            .ToListAsync();

        return ServiceResult<List<ExperienceDto>>.Ok(experiences);
    }
}
