// This file is used by Code Analysis to maintain SuppressMessage
// attributes that are applied to this project.
// Project-level suppressions either have no target or are given
// a specific target and scoped to a namespace, type, member, etc.

using System.Diagnostics.CodeAnalysis;

[assembly: SuppressMessage("Major Code Smell", "S3241:Methods should not return values that are never used", Justification = "Aspire ServiceDefaults template: builder helpers keep the fluent TBuilder-returning shape.", Scope = "member", Target = "~M:Microsoft.Extensions.Hosting.ServiceDefaultsExtensions.ConfigureOpenTelemetry``1(``0)~``0")]
[assembly: SuppressMessage("Major Code Smell", "S3241:Methods should not return values that are never used", Justification = "Aspire ServiceDefaults template: builder helpers keep the fluent TBuilder-returning shape.", Scope = "member", Target = "~M:Microsoft.Extensions.Hosting.ServiceDefaultsExtensions.AddOpenTelemetryExporters``1(``0)~``0")]
[assembly: SuppressMessage("Major Code Smell", "S3241:Methods should not return values that are never used", Justification = "Aspire ServiceDefaults template: builder helpers keep the fluent TBuilder-returning shape.", Scope = "member", Target = "~M:Microsoft.Extensions.Hosting.ServiceDefaultsExtensions.AddDefaultHealthChecks``1(``0)~``0")]
[assembly: SuppressMessage("Style", "IDE0053:Use expression body for lambda expression", Justification = "Readability: block bodies keep the multi-line metrics/tracing builder chains clear.", Scope = "member", Target = "~M:Microsoft.Extensions.Hosting.ServiceDefaultsExtensions.ConfigureOpenTelemetry``1(``0)~``0")]
