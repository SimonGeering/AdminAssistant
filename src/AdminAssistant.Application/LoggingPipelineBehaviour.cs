using Microsoft.Extensions.Logging;

namespace AdminAssistant.Application;

/// <summary>Logger for Mediator</summary>
/// <typeparam name="TRequest"></typeparam>
/// <typeparam name="TResponse"></typeparam>
/// <remarks>See "https://github.com/martinothamar/Mediator?tab=readme-ov-file#44-use-pipeline-behaviors"</remarks>
internal sealed class LoggingPipelineBehaviour<TRequest, TResponse>(ILoggingProvider loggingProvider)
    : IPipelineBehavior<TRequest, TResponse> where TRequest : Mediator.IMessage
{
    public async ValueTask<TResponse> Handle(TRequest message, MessageHandlerDelegate<TRequest, TResponse> next, CancellationToken cancellationToken)
    {
        if (message is null)
            throw new ArgumentNullException(nameof(message));

        //Request
        var requestName = typeof(TRequest).Name;

        LoggingPipelineBehaviourLog.HandlingStarted(loggingProvider, requestName);

        if (loggingProvider.IsEnabled(LogLevel.Debug))
        {
            foreach (var prop in message.GetType().GetProperties())
            {
                LoggingPipelineBehaviourLog.RequestProperty(loggingProvider, prop.Name, prop.GetValue(message, null));
            }
        }

        var response = await next(message, cancellationToken).ConfigureAwait(false);

        //Response
        if (response is not IResult result)
        {
            LoggingPipelineBehaviourLog.HandlingCompleted(loggingProvider, requestName);
            return response;
        }

        var status = LogResultDetails(requestName, result);

        LoggingPipelineBehaviourLog.HandlingCompletedWithStatus(loggingProvider, requestName, status);
        return response;
    }

    private string LogResultDetails(string requestName, IResult result)
    {
        if (loggingProvider.IsEnabled(LogLevel.Debug))
        {
            if (result.Errors.Any())
                LoggingPipelineBehaviourLog.HandlingErrors(loggingProvider, requestName, result.Errors.Count());

            if (result.ValidationErrors.Any())
                LoggingPipelineBehaviourLog.HandlingValidationErrors(loggingProvider, requestName, result.ValidationErrors.Count());
        }

        return result.Status.ToString();
    }
}

/// <summary>Source-generated log messages for <see cref="LoggingPipelineBehaviour{TRequest, TResponse}"/> (CA1848).</summary>
internal static partial class LoggingPipelineBehaviourLog
{
    [LoggerMessage(EventId = 1, Level = LogLevel.Information, Message = "{RequestName} Handling Started")]
    internal static partial void HandlingStarted(ILogger logger, string requestName);

    [LoggerMessage(EventId = 2, Level = LogLevel.Debug, Message = "{Property} : {@Value}")]
    internal static partial void RequestProperty(ILogger logger, string property, object? value);

    [LoggerMessage(EventId = 3, Level = LogLevel.Information, Message = "{RequestName} Handling Completed")]
    internal static partial void HandlingCompleted(ILogger logger, string requestName);

    [LoggerMessage(EventId = 4, Level = LogLevel.Information, Message = "{RequestName} Handling Completed - {Status}")]
    internal static partial void HandlingCompletedWithStatus(ILogger logger, string requestName, string status);

    [LoggerMessage(EventId = 5, Level = LogLevel.Debug, Message = "{RequestName} Handling - {ErrorCount} Errors:")]
    internal static partial void HandlingErrors(ILogger logger, string requestName, int errorCount);

    [LoggerMessage(EventId = 6, Level = LogLevel.Debug, Message = "{RequestName} Handling - {ValidationErrorCount} Validation Errors:")]
    internal static partial void HandlingValidationErrors(ILogger logger, string requestName, int validationErrorCount);
}
