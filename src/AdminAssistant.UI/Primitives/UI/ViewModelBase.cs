using CommunityToolkit.Mvvm.ComponentModel;

namespace AdminAssistant.Primitives.UI;

// See https://docs.microsoft.com/en-us/windows/communitytoolkit/mvvm/introduction

public interface IViewModelBase : INotifyPropertyChanged
{
    bool IsDesignerDemo { get; }
    Task OnInitializedAsync();
    bool IsBusy { get; }

    IAsyncRelayCommand Loaded { get; }
}
internal abstract class ViewModelBase : ObservableObject, IViewModelBase
{
    public bool IsDesignerDemo { get; } = false;

    [Obsolete("Replaced with OnLoadedAsync")]
    public virtual async Task OnInitializedAsync() => await OnLoadedAsync().ConfigureAwait(true);

    protected ILoggingProvider Log { get; }

    public bool IsBusy
    {
        get;
        protected set => SetProperty(ref field, value);
    }


    public IAsyncRelayCommand Loaded { get; }

    public virtual async Task OnLoadedAsync() => await Task.CompletedTask.ConfigureAwait(false);

    protected ViewModelBase(ILoggingProvider log)
    {
        Log = log;
        Loaded = new AsyncRelayCommand(execute: OnLoadedAsync);
    }
}
public abstract class DesignerViewModelBase : ObservableObject, IViewModelBase
{
    public bool IsDesignerDemo { get; } = true;
    public Task OnInitializedAsync() => Task.CompletedTask;
    public bool IsBusy { get; }
    public IAsyncRelayCommand Loaded { get; } = null!;
}
