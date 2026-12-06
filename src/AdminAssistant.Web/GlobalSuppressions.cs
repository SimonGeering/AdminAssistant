// This file is used by Code Analysis to maintain SuppressMessage
// attributes that are applied to this project.
// Project-level suppressions either have no target or are given
// a specific target and scoped to a namespace, type, member, etc.

using System.Diagnostics.CodeAnalysis;

[assembly: SuppressMessage("Reliability", "CA2007:Consider calling ConfigureAwait on the awaited task", Justification = "Blazor Server app: component continuations must resume on the renderer's synchronization context, so ConfigureAwait(false) must not be used.", Scope = "namespaceanddescendants", Target = "~N:AdminAssistant.Web")]
[assembly: SuppressMessage("Reliability", "CA2007:Consider calling ConfigureAwait on the awaited task", Justification = "Blazor Server app: component continuations must resume on the renderer's synchronization context, so ConfigureAwait(false) must not be used.", Scope = "namespaceanddescendants", Target = "~N:AdminAssistant.Blazor.Client")]
[assembly: SuppressMessage("Maintainability", "CA1515:Consider making public types internal", Justification = "Base class for Razor components, which are generated public; a less accessible base class would not compile (CS0060).", Scope = "type", Target = "~T:AdminAssistant.Blazor.Client.Shared.AdminAssistantComponentBase`2")]
[assembly: SuppressMessage("Maintainability", "CA1515:Consider making public types internal", Justification = "Base class for Razor components, which are generated public; a less accessible base class would not compile (CS0060).", Scope = "type", Target = "~T:AdminAssistant.Blazor.Client.Shared.AdminAssistantLayoutComponentBase`1")]
[assembly: SuppressMessage("Maintainability", "CA1515:Consider making public types internal", Justification = "Base class for Razor components, which are generated public; a less accessible base class would not compile (CS0060).", Scope = "type", Target = "~T:AdminAssistant.Blazor.Client.Shared.WidgetComponentBase`2")]
[assembly: SuppressMessage("Maintainability", "CA1515:Consider making public types internal", Justification = "Base class for Razor components, which are generated public; a less accessible base class would not compile (CS0060).", Scope = "type", Target = "~T:AdminAssistant.Blazor.Client.Modules.AdminAssistantModulePageBase`2")]
[assembly: SuppressMessage("Maintainability", "CA1515:Consider making public types internal", Justification = "Base class for Razor components, which are generated public; a less accessible base class would not compile (CS0060).", Scope = "type", Target = "~T:AdminAssistant.Blazor.Client.Modules.DashboardModule.DashboardWidgetComponentBase`2")]
