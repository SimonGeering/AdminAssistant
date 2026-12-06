namespace AdminAssistant.Modules.BudgetModule.Queries;

#pragma warning disable MSG0005 // MediatorGenerator message warning - WIP: remove when BudgetQueryHandler is written
public sealed record BudgetQuery : IRequest<Result<IEnumerable<Budget>>>;
#pragma warning restore MSG0005
