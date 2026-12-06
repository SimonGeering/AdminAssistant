namespace AdminAssistant.Modules.TasksModule.Queries
{
#pragma warning disable MSG0005 // MediatorGenerator message warning - WIP: remove when TaskListQueryHandler is written
    public sealed record TaskListQuery : IRequest<Result<IEnumerable<TaskList>>>;
#pragma warning restore MSG0005
}
