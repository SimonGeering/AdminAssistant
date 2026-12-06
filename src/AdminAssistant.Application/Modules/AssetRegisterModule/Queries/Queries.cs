namespace AdminAssistant.Modules.AssetRegisterModule.Queries;

#pragma warning disable MSG0005 // MediatorGenerator message warning - WIP: remove when AssetQueryHandler is written
public sealed record AssetQuery : IRequest<Result<IEnumerable<Asset>>>;
#pragma warning restore MSG0005
