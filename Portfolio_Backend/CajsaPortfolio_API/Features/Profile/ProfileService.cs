using CajsaPortfolio_API.Common.Data;
using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Profile.DTOs;
using Microsoft.EntityFrameworkCore;

namespace CajsaPortfolio_API.Features.Profile;

public class ProfileService : IProfileService
{
    private readonly AppDbContext _dbContext;

    public ProfileService(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<ServiceResult<ProfileDto>> GetProfileAsync()
    {
        var profile = await _dbContext.ProfileInfos
            .AsNoTracking()
            .Select(profileInfo => new ProfileDto
            {
                Id = profileInfo.Id,
                FullName = profileInfo.FullName,
                Title = profileInfo.Title,
                Bio = profileInfo.Bio,
                Email = profileInfo.Email,
                Location = profileInfo.Location,
                LinkedInUrl = profileInfo.LinkedInUrl,
                GitHubUrl = profileInfo.GitHubUrl,
                LiaPeriod1 = profileInfo.LiaPeriod1,
                LiaPeriod2 = profileInfo.LiaPeriod2
            })
            .FirstOrDefaultAsync();

        return profile is null
            ? ServiceResult<ProfileDto>.NotFound("Profile information was not found.")
            : ServiceResult<ProfileDto>.Ok(profile);
    }
}
