namespace AdminAssistant.Modules.MailModule.Queries
{
#pragma warning disable MSG0005 // MediatorGenerator message warning - WIP: remove when MailMessageQueryHandler is written
    public sealed record MailMessageQuery : IRequest<Result<IEnumerable<MailMessage>>>;
#pragma warning restore MSG0005
}
