// This file is used by Code Analysis to maintain SuppressMessage
// attributes that are applied to this project.
// Project-level suppressions either have no target or are given
// a specific target and scoped to a namespace, type, member, etc.

using System.Diagnostics.CodeAnalysis;

[assembly: SuppressMessage("Reliability", "CA2007:Consider calling ConfigureAwait on the awaited task", Justification = "Worker service app: the generic host has no synchronization context, so ConfigureAwait has no effect.", Scope = "namespaceanddescendants", Target = "~N:AdminAssistant")]
[assembly: SuppressMessage("Reliability", "CA2007:Consider calling ConfigureAwait on the awaited task", Justification = "App entry point (top-level statements): the generic host has no synchronization context, so ConfigureAwait has no effect.", Scope = "type", Target = "~T:Program")]
