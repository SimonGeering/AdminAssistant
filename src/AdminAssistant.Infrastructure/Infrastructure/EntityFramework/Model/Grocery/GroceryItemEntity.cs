namespace AdminAssistant.Infrastructure.EntityFramework.Model.Grocery;

public sealed class GroceryItemEntity
{
    public int GroceryItemID { get; set; }
    public int AuditID { get; set; }
    public int OwnerID { get; internal set; }


#pragma warning disable CA1056 // URI-like properties should not be strings - WIP: Grocery entity not yet modelled; decide on Uri vs string (EF column mapping) when it is.
    public string URI { get; set; } = string.Empty;
#pragma warning restore CA1056

    public Core.AuditEntity Audit { get; internal set; } = null!;
}
