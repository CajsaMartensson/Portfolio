using CajsaPortfolio_API.Common.ServiceResults;
using CajsaPortfolio_API.Features.Overview.DTOs;

namespace CajsaPortfolio_API.Features.Overview;

public interface IOverviewService
{
    Task<ServiceResult<OverviewResponseDto>> GetOverviewAsync();
}
