using Microsoft.AspNetCore.Mvc;

namespace AdminAssistant.Api.Controllers;

#pragma warning disable CA1515 // Consider making public types internal - WIP: remove when the Weather sample is deleted
#pragma warning disable CA1848 // Use the LoggerMessage delegates - WIP: remove when the Weather sample is deleted
#pragma warning disable CA5394 // Do not use insecure randomness - WIP: remove when the Weather sample is deleted
[ApiController]
[Route("api/v1/weather-module/[controller]")]
[ApiExplorerSettings(GroupName = "Weather Module")]
public class WeatherForecastController(ILogger<WeatherForecastController> logger) : ControllerBase
{
    private static readonly string[] Summaries = ["Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"];

    [EndpointDescription("Retrieve a list of weather forecast information")]
    [EndpointSummary("Get Weather")]
    [Tags("Weather")]
    [HttpGet(Name = "GetWeatherForecast")]
    [ProducesResponseType<IEnumerable<WeatherForecast>>(StatusCodes.Status200OK, "application/json")]
    public IEnumerable<WeatherForecast> Get()
    {
        logger.LogInformation("Retrieving weather forecast data");

        return Enumerable.Range(1, 5).Select(index => new WeatherForecast
            {
                Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            })
            .ToArray();
    }
}
#pragma warning restore CA5394
#pragma warning restore CA1848
#pragma warning restore CA1515
