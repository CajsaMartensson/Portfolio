using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Profile.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace CajsaPortfolio_API.Features.Profile;

[ApiController]
[Route("api/profile")]
public class ProfileController : ControllerBase
{
    private readonly IProfileService _profileService;

    public ProfileController(IProfileService profileService)
    {
        _profileService = profileService;
    }

    [HttpGet]
    public async Task<ActionResult<ProfileDto>> GetProfileAsync()
    {
        var result = await _profileService.GetProfileAsync();

        if (result.SuccessfulResult)
        {
            return Ok(result.Data);
        }

        if (result.Status == ServiceResultStatus.NotFound)
        {
            return NotFound(result.ErrorMessage);
        }

        return BadRequest(result.ErrorMessage);
    }
}
