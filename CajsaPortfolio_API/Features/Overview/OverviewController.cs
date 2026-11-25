using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Overview.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace CajsaPortfolio_API.Features.Overview;

[ApiController]
[Route("api/[controller]")]
public class OverviewController : ControllerBase
{
    private readonly IOverviewService _overviewService;

    public OverviewController(IOverviewService overviewService)
    {
        _overviewService = overviewService;
    }

    [HttpGet]
    public async Task<ActionResult<OverviewResponseDto>> GetOverviewAsync()
    {
        var result = await _overviewService.GetOverviewAsync();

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
