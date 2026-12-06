namespace AdminAssistant.Infrastructure.DAL;

public interface IReadOnlyRepository<TDomainModel, TId>
    where TDomainModel : IPersistable
    where TId : Id
{
    Task<TDomainModel?> GetAsync(TId id, CancellationToken cancellationToken);
    Task<IReadOnlyList<TDomainModel>> GetListAsync(CancellationToken cancellationToken);
}
