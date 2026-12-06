using AdminAssistant.Modules.ContactsModule.Infrastructure.DAL;

namespace AdminAssistant.Modules.ContactsModule.Queries;

public sealed record ContactQuery : IRequest<Result<IEnumerable<Contact>>>;

internal sealed class ContactQueryHandler(IContactRepository contactRepository, ILoggingProvider loggingProvider)
    : RequestHandlerBase<ContactQuery, Result<IEnumerable<Contact>>>(loggingProvider)
{
    public override async ValueTask<Result<IEnumerable<Contact>>> Handle(ContactQuery request, CancellationToken cancellationToken)
    {
        var result = await contactRepository.GetListAsync(cancellationToken).ConfigureAwait(false);
        return Result<IEnumerable<Contact>>.Success(result);
    }
}
