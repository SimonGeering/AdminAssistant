// This file is used by Code Analysis to maintain SuppressMessage
// attributes that are applied to this project.
// Project-level suppressions either have no target or are given
// a specific target and scoped to a namespace, type, member, etc.

using System.Diagnostics.CodeAnalysis;

[assembly: SuppressMessage("Maintainability", "CA1515:Consider making public types internal", Justification = "ASP.NET Core only discovers public controllers, and AdminAssistant.Test unit-tests them directly.", Scope = "namespaceanddescendants", Target = "~N:AdminAssistant.WebAPI.v1")]
