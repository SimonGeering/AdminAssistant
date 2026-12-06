using System.Diagnostics.CodeAnalysis;
using Microsoft.EntityFrameworkCore;

namespace AdminAssistant.Infrastructure.EntityFramework.Model;

internal static class BillingSchema
{
#pragma warning disable CA1823 // Avoid unused private fields - WIP: used once BillingSchema.OnModelCreating is implemented.
    [SuppressMessage("CodeQuality", "IDE0051:Remove unused private members", Justification = "WIP")]
    private const string Name = "Billing";
#pragma warning restore CA1823

    [SuppressMessage("Style", "IDE0060:Remove unused parameter", Justification = "WIP")]
    internal static void OnModelCreating(ModelBuilder modelBuilder)
    {
        // TODO: BillingSchema.OnModelCreating
    }
}
