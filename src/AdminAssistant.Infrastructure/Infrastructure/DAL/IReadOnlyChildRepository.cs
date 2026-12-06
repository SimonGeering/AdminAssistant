namespace AdminAssistant.Infrastructure.DAL;

public interface IReadOnlyChildRepository<TDomainModel>
    where TDomainModel : IPersistable
{
    Task<TDomainModel?> GetAsync(int id, CancellationToken cancellationToken);
    Task<IReadOnlyList<TDomainModel>> GetListAsync(int parentID, CancellationToken cancellationToken);
    Task<IReadOnlyList<TDomainModel>> GetListAsync(IPersistable parent, CancellationToken cancellationToken)
        => GetListAsync(parent.PrimaryKey.Value, cancellationToken);
}
