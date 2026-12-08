using CajsaPortfolio_API.Features.Educations.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace CajsaPortfolio_API.Features.Educations;

[ApiController]
[Route("api/educations")]
public class EducationsController : ControllerBase
{
    private readonly IEducationsService _educationsService;

    public EducationsController(IEducationsService educationsService)
    {
        _educationsService = educationsService;
    }

    [HttpGet]
    public async Task<ActionResult<List<EducationDto>>> GetEducationsAsync()
    {
        var result = await _educationsService.GetEducationsAsync();
        return Ok(result.Data ?? []);
    }
}
