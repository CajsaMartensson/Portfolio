using CajsaPortfolio_API.Common.Data;
using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Overview.DTOs;
using Microsoft.EntityFrameworkCore;

namespace CajsaPortfolio_API.Features.Overview;

public class OverviewService : IOverviewService
{
    private readonly AppDbContext _dbContext;

    public OverviewService(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<ServiceResult<OverviewResponseDto>> GetOverviewAsync()
    {
        var profileInfo = await _dbContext.ProfileInfos
            .AsNoTracking()
            .FirstOrDefaultAsync();

        if (profileInfo is null)
        {
            return ServiceResult<OverviewResponseDto>.NotFound("Profile information was not found.");
        }

        var experiences = await _dbContext.Experiences
            .AsNoTracking()
            .ToListAsync();

        var educations = await _dbContext.Educations
            .AsNoTracking()
            .ToListAsync();

        var projects = await _dbContext.Projects
            .AsNoTracking()
            .ToListAsync();

        var resultDto = new OverviewResponseDto
        {
            ProfileInfo = new ProfileInfoDto
            {
                Id = profileInfo.Id,
                FullName = profileInfo.FullName,
                Title = profileInfo.Title,
                Bio = profileInfo.Bio,
                Email = profileInfo.Email,
                Phone = profileInfo.Phone,
                Location = profileInfo.Location,
                LinkedInUrl = profileInfo.LinkedInUrl,
                GitHubUrl = profileInfo.GitHubUrl,
                LiaPeriod1 = profileInfo.LiaPeriod1,
                LiaPeriod2 = profileInfo.LiaPeriod2
            },
            Experiences = experiences.Select(experience => new ExperienceDto
            {
                Id = experience.Id,
                Role = experience.Role,
                Workplace = experience.Workplace,
                StartYear = experience.StartYear,
                EndYear = experience.EndYear,
                IsCurrent = experience.IsCurrent,
                Description = experience.Description,
                KeyLearnings = experience.KeyLearnings
            }).ToList(),
            Educations = educations.Select(education => new EducationDto
            {
                Id = education.Id,
                Program = education.Program,
                School = education.School,
                StartYear = education.StartYear,
                EndYear = education.EndYear,
                Description = education.Description
            }).ToList(),
            Projects = projects.Select(project => new ProjectDto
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
            }).ToList()
        };

        return ServiceResult<OverviewResponseDto>.Ok(resultDto);
    }
}
