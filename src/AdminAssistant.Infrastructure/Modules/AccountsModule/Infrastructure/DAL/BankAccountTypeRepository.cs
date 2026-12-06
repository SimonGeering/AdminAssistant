using AdminAssistant.Infrastructure.DAL;
using AdminAssistant.Infrastructure.EntityFramework;
using AdminAssistant.Infrastructure.Providers;
using AdminAssistant.Shared;
using Microsoft.EntityFrameworkCore;

namespace AdminAssistant.Modules.AccountsModule.Infrastructure.DAL;

public interface IBankAccountTypeRepository : IReadOnlyRepository<BankAccountType, BankAccountTypeId>;

internal sealed class BankAccountTypeRepository(
    IApplicationDbContext dbContext,
    IDateTimeProvider dateTimeProvider,
    IUserContextProvider userContextProvider)
    : RepositoryBase(dbContext, dateTimeProvider, userContextProvider), IBankAccountTypeRepository
{
    public async Task<BankAccountType?> GetAsync(BankAccountTypeId id, CancellationToken cancellationToken)
    {
        var data = await DbContext.BankAccountTypes.FirstOrDefaultAsync(x => x.BankAccountTypeID == id.Value, cancellationToken).ConfigureAwait(false);
        return data?.ToBankAccountType();
    }

    public async Task<IReadOnlyList<BankAccountType>> GetListAsync(CancellationToken cancellationToken)
    {
        var data = await DbContext.BankAccountTypes.ToListAsync(cancellationToken).ConfigureAwait(false);
        return data.ToBankAccountTypeList();
    }
}
