using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Profile.DTOs;

namespace CajsaPortfolio_API.Features.Profile;

public interface IProfileService
{
    Task<ServiceResult<ProfileDto>> GetProfileAsync();
}
