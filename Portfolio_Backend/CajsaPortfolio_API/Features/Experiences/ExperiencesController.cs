using CajsaPortfolio_API.Features.Experiences.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace CajsaPortfolio_API.Features.Experiences;

[ApiController]
[Route("api/experiences")]
public class ExperiencesController : ControllerBase
{
    private readonly IExperiencesService _experiencesService;

    public ExperiencesController(IExperiencesService experiencesService)
    {
        _experiencesService = experiencesService;
    }

    [HttpGet]
    public async Task<ActionResult<List<ExperienceDto>>> GetExperiencesAsync()
    {
        var result = await _experiencesService.GetExperiencesAsync();
        return Ok(result.Data ?? []);
    }
}
