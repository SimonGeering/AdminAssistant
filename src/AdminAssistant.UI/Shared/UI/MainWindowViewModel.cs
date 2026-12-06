namespace AdminAssistant.Shared.UI;

public interface IMainWindowViewModel : IViewModelBase
{
    SidebarStateSettings Sidebar { get; }

    IReadOnlyList<ModeSelectionItem> Modes { get; }
    ModeSelectionItem ActiveMode { get; }

    IReadOnlyList<ModuleSelectionItem> Modules { get; }
    ModuleSelectionItem ActiveModule { get; }
    string FooterText { get; }

    void OnSideBarControlButtonClick();

    void OnSelectedModeChanged(ModeSelectionItem selectedMode);
    void OnSelectedModuleChanged(ModuleSelectionItem selectedModule);
}
#pragma warning disable CA1812 // Instantiated via DI
internal sealed class MainWindowViewModel : ViewModelBase, IMainWindowViewModel
{
    private const string SelectedModuleStyle = "active";

    private readonly IMessenger _messenger;

    private readonly SidebarStateSettings _contractedSidebarState;
    private readonly SidebarStateSettings _expandedSidebarState;

    public MainWindowViewModel(IMessenger messenger, IAppService appService, ILoggingProvider loggerProvider)
        : base(loggerProvider)
    {
        Log.Start();

        _messenger = messenger;
        _messenger.RegisterAll(this);

        _activeMode = appService.GetDefaultMode();
        _activeModule = appService.GetDefaultModule();

        FooterText = $"Admin Assistant - V{System.Reflection.Assembly.GetExecutingAssembly().GetName().Version}";

        _contractedSidebarState = new SidebarStateSettings(ExpandedContractedStateToggle.Contracted, "fa fa-lg fa-angle-double-right", "cl-navbar-contracted", false);
        _expandedSidebarState = new SidebarStateSettings(ExpandedContractedStateToggle.Expanded, "fa fa-lg fa-angle-double-left", "cl-navbar-expanded", true);
        Sidebar = _expandedSidebarState;

        Modes = appService.GetModes();
        ActiveMode = appService.GetDefaultMode();

        Modules = appService.GetModules();
        ActiveModule = appService.GetDefaultModule();
        ActiveModule.StyleClass = SelectedModuleStyle;

        Log.Finish();
    }
    ~MainWindowViewModel() => _messenger.UnregisterAll(this);

    private ModeSelectionItem _activeMode;
    public ModeSelectionItem ActiveMode
    {
        get => _activeMode;
        set => SetProperty(ref _activeMode, value);
    }

    private ModuleSelectionItem _activeModule;
    public ModuleSelectionItem ActiveModule
    {
        get => _activeModule;
        set => SetProperty(ref _activeModule, value);
    }

    public SidebarStateSettings Sidebar { get; private set; }

    public IReadOnlyList<ModeSelectionItem> Modes { get; }

    public IReadOnlyList<ModuleSelectionItem> Modules { get; }

    public void OnSideBarControlButtonClick()
    {
        switch (Sidebar.State)
        {
            case ExpandedContractedStateToggle.Contracted:
                Sidebar = _expandedSidebarState;
                foreach (var mode in Modes)
                    mode.Label = mode.Tag;
                foreach (var module in Modules)
                    module.Label = module.Tag;
                break;

            case ExpandedContractedStateToggle.Expanded:
                Sidebar = _contractedSidebarState;
                foreach (var mode in Modes)
                    mode.Label = string.Empty;
                foreach (var module in Modules)
                    module.Label = string.Empty;
                break;
        }
        OnPropertyChanged(nameof(Sidebar));
    }

    public void OnSelectedModeChanged(ModeSelectionItem selectedMode)
    {
        ActiveMode = selectedMode;
        _messenger.Send(new ModeSelectionChangedMessage(ActiveMode));
    }

    public void OnSelectedModuleChanged(ModuleSelectionItem selectedModule)
    {
        ActiveModule = selectedModule;
        foreach (var module in Modules)
            module.StyleClass = string.Empty;
        ActiveModule.StyleClass = SelectedModuleStyle;

        _messenger.Send(new ModuleSelectionChangedMessage(ActiveModule));
    }

    public string FooterText { get; }
}
#pragma warning restore CA1812
