using AdminAssistant.WebAPIClient.v1.DocumentsModule;

namespace AdminAssistant.Modules.DocumentsModule.UI;

public interface IDocumentsService
{
    Task<IReadOnlyList<Document>> GetDocumentListAsync();
}
internal sealed class DocumentsService(
    IDocumentApiClient documentApiClient,
    ILoggingProvider log)
    : ServiceBase(log), IDocumentsService
{
    public async Task<IReadOnlyList<Document>> GetDocumentListAsync()
    {
        Log.Start();

        var response = await documentApiClient.GetDocumentsAsync().ConfigureAwait(false);
        var result = new List<Document>(response.ToDocumentEnumeration());

        return Log.Finish(result);
    }
}
