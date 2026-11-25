namespace CajsaPortfolio_API.Common.ServiceResults;

public enum ServiceResultStatus
{
    Success,
    NotFound,
    ValidationError,
    Unauthorized,
    Forbidden,
    Conflict
}

public record ServiceResult(ServiceResultStatus Status, string? ErrorMessage = null)
{
    public bool SuccessfulResult => Status == ServiceResultStatus.Success;

    public static ServiceResult Ok() => new(ServiceResultStatus.Success);
    public static ServiceResult NotFound(string errorMessage) => new(ServiceResultStatus.NotFound, errorMessage);
    public static ServiceResult ValidationError(string errorMessage) => new(ServiceResultStatus.ValidationError, errorMessage);
    public static ServiceResult Unauthorized(string? errorMessage = null) => new(ServiceResultStatus.Unauthorized, errorMessage);
    public static ServiceResult Forbidden(string? errorMessage = null) => new(ServiceResultStatus.Forbidden, errorMessage);
    public static ServiceResult Conflict(string errorMessage) => new(ServiceResultStatus.Conflict, errorMessage);
}

public record ServiceResult<T>(ServiceResultStatus Status, T? Data = default, string? ErrorMessage = null)
{
    public bool SuccessfulResult => Status == ServiceResultStatus.Success;

    public static ServiceResult<T> Ok(T data) => new(ServiceResultStatus.Success, data);
    public static ServiceResult<T> NotFound(string errorMessage) => new(ServiceResultStatus.NotFound, default, errorMessage);
    public static ServiceResult<T> ValidationError(string errorMessage) => new(ServiceResultStatus.ValidationError, default, errorMessage);
    public static ServiceResult<T> Unauthorized(string? errorMessage = null) => new(ServiceResultStatus.Unauthorized, default, errorMessage);
    public static ServiceResult<T> Forbidden(string? errorMessage = null) => new(ServiceResultStatus.Forbidden, default, errorMessage);
    public static ServiceResult<T> Conflict(string errorMessage) => new(ServiceResultStatus.Conflict, default, errorMessage);
}
