// This file is used by Code Analysis to maintain SuppressMessage
// attributes that are applied to this project.
// Project-level suppressions either have no target or are given
// a specific target and scoped to a namespace, type, member, etc.

[assembly: SuppressMessage("Reliability", "CA2007:Consider calling ConfigureAwait on the awaited task", Justification = "Test code: xUnit1030 advises against ConfigureAwait(false) in tests, and xUnit manages its own synchronization context.", Scope = "namespaceanddescendants", Target = "~N:AdminAssistant.Test")]
[assembly: SuppressMessage("Performance", "CA1873:Avoid potentially expensive logging", Justification = "False positive: the It.IsAny<T>() arguments are inside a Moq Setup expression tree, which is never executed as a log call.", Scope = "member", Target = "~M:Microsoft.Extensions.DependencyInjection.DependencyInjectionExtensions.AddMockLogging(Microsoft.Extensions.DependencyInjection.IServiceCollection)")]

[assembly: SuppressMessage("Spellchecker", "CRRSP06:A misspelled word has been found", Justification = "system table name", Scope = "member", Target = "~M:AdminAssistant.Test.IntegrationTestBase.#ctor")]
[assembly: SuppressMessage("Blocker Code Smell", "S2699:Tests should include assertions", Justification = "WIP", Scope = "member", Target = "~M:AdminAssistant.Test.UI.Modules.AccountsModule.BankEditDialogViewModel_Should.ShowAnNewBankAccount_WhenOpenedForCreate~System.Threading.Tasks.Task")]
[assembly: SuppressMessage("Style", "IDE0305:Simplify collection initialization", Justification = "Readability", Scope = "member", Target = "~M:AdminAssistant.Test.IntegrationTestBase.SeedBankAccountTypeTestData(AdminAssistant.Infra.DAL.EntityFramework.IApplicationDbContext)~System.Threading.Tasks.Task{System.Collections.Generic.List{AdminAssistant.Infra.DAL.EntityFramework.Model.Accounts.BankAccountTypeEntity}}")]
[assembly: SuppressMessage("Style", "IDE0305:Simplify collection initialization", Justification = "Readability", Scope = "member", Target = "~M:AdminAssistant.Test.IntegrationTestBase.SeedCurrencyTestData(AdminAssistant.Infra.DAL.EntityFramework.IApplicationDbContext)~System.Threading.Tasks.Task{System.Collections.Generic.List{AdminAssistant.Infra.DAL.EntityFramework.Model.Core.CurrencyEntity}}")]
