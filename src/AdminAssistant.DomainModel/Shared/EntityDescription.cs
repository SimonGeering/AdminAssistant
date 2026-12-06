namespace AdminAssistant.Shared;

public abstract record EntityDescription(string Value)
{
    /// <summary>
    /// The maximum length of a description field.
    /// </summary>
    public const int MaxLength = 255;
    public sealed override string ToString() => Value;
}
