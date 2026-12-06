namespace AdminAssistant.Modules.CalendarModule.Queries;

#pragma warning disable MSG0005 // MediatorGenerator message warning - WIP: remove when ReminderQueryHandler is written
public sealed record ReminderQuery : IRequest<Result<IEnumerable<Reminder>>>;
#pragma warning restore MSG0005
