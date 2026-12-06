// This file is used by Code Analysis to maintain SuppressMessage
// attributes that are applied to this project.
// Project-level suppressions either have no target or are given
// a specific target and scoped to a namespace, type, member, etc.

using System.Diagnostics.CodeAnalysis;

[assembly: SuppressMessage("Spellchecker", "CRRSP05:A misspelled word has been found", Justification = "Url", Scope = "member", Target = "~M:AdminAssistant.Infra.DAL.EntityFramework.IApplicationDbContext.SaveChangesAsync(System.Threading.CancellationToken)~System.Threading.Tasks.Task{System.Int32}")]
[assembly: SuppressMessage("Spellchecker", "CRRSP08:A misspelled word has been found", Justification = "MediatR", Scope = "namespace", Target = "~N:AdminAssistant.Framework.MediatR")]
[assembly: SuppressMessage("Spellchecker", "CRRSP04:A misspelled word has been found", Justification = "MediatR", Scope = "type", Target = "~T:AdminAssistant.Framework.MediatR.LoggingBehaviour`2")]
[assembly: SuppressMessage("Members", "CRR0026:Unused member", Justification = "DB Design", Scope = "member", Target = "~F:AdminAssistant.Infra.DAL.EntityFramework.Model.BillingSchema.Name")]
[assembly: SuppressMessage("Members", "CRR0026:Unused member", Justification = "DB Design", Scope = "member", Target = "~F:AdminAssistant.Infra.DAL.EntityFramework.Model.CalendarSchema.Name")]

[assembly: SuppressMessage("Performance", "CA1814:Prefer jagged arrays over multidimensional", Justification = "EF Migration Generated Code", Scope = "member", Target = "~M:AdminAssistant.Infra.DAL.EntityFramework.Migrations.Initial.Up(Microsoft.EntityFrameworkCore.Migrations.MigrationBuilder)")]
[assembly: SuppressMessage("Design", "CA1062:Validate arguments of public methods", Justification = "EF Migration Generated Code", Scope = "member", Target = "~M:AdminAssistant.Infra.DAL.EntityFramework.Migrations.Initial.Down(Microsoft.EntityFrameworkCore.Migrations.MigrationBuilder)")]
[assembly: SuppressMessage("Design", "CA1062:Validate arguments of public methods", Justification = "EF Migration Generated Code", Scope = "member", Target = "~M:AdminAssistant.Infra.DAL.EntityFramework.Migrations.Initial.Up(Microsoft.EntityFrameworkCore.Migrations.MigrationBuilder)")]
[assembly: SuppressMessage("Style", "IDE0019:Use pattern matching", Justification = "Readability", Scope = "member", Target = "~M:AdminAssistant.Framework.MediatR.LoggingBehaviour`2.Handle(`0,System.Threading.CancellationToken,MediatR.RequestHandlerDelegate{`1})~System.Threading.Tasks.Task{`1}")]
[assembly: SuppressMessage("Style", "IDE0053:Use expression body for lambda expression", Justification = "EF Migration Generated Code - not hand-edited", Scope = "namespaceanddescendants", Target = "~N:AdminAssistant.Infrastructure.EntityFramework.Migrations.Postgres")]
[assembly: SuppressMessage("Performance", "CA1861:Avoid constant arrays as arguments", Justification = "EF Migration Generated Code - not hand-edited; migrations run once", Scope = "namespaceanddescendants", Target = "~N:AdminAssistant.Infrastructure.EntityFramework.Migrations.Postgres")]



[assembly: SuppressMessage("Major Code Smell", "S4035:Classes implementing \"IEquatable<T>\" should be sealed", Justification = "False  positive - fails to detect generic implementation.", Scope = "type", Target = "~T:AdminAssistant.Framework.Primitives.DomainEntity`1")]
[assembly: SuppressMessage("Major Code Smell", "S4035:Classes implementing \"IEquatable<T>\" should be sealed", Justification = "False  positive - fails to detect generic implementation.", Scope = "type", Target = "~T:AdminAssistant.Framework.Primitives.ValueObject")]
[assembly: SuppressMessage("Major Bug", "S3343:Caller information parameters should come at the end of the parameter list", Justification = "False  positive - not possible due to param array.", Scope = "member", Target = "~M:AdminAssistant.Infra.Providers.ILoggingProvider.Start(System.String,System.String,System.String,System.Int32,System.Object[])")]
[assembly: SuppressMessage("Major Bug", "S3343:Caller information parameters should come at the end of the parameter list", Justification = "False  positive - not possible due to param array.", Scope = "member", Target = "~M:AdminAssistant.Infra.Providers.ILoggingProvider.Finish(System.String,System.String,System.String,System.Int32,System.Object[])")]
[assembly: SuppressMessage("Major Bug", "S3343:Caller information parameters should come at the end of the parameter list", Justification = "False  positive - not possible due to param array.", Scope = "member", Target = "~M:AdminAssistant.Infra.Providers.ILoggingProvider.Finish``1(``0,System.String,System.String,System.String,System.Int32,System.Object[])~``0")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.AccountsModule.CQRS.BankQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.AccountsModule.CQRS.BankAccountTypesQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.ContactsModule.CQRS.ContactQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.CalendarModule.CQRS.ReminderQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.AssetRegisterModule.CQRS.AssetQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.CoreModule.CQRS.CurrenciesQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.DocumentsModule.CQRS.DocumentQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.MailModule.CQRS.MailMessageQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.TasksModule.CQRS.TaskListQuery")]
[assembly: SuppressMessage("Minor Code Smell", "S2094:Classes should not be empty", Justification = "False positive - MediatR implementation", Scope = "type", Target = "~T:AdminAssistant.DomainModel.Modules.BudgetModule.CQRS.BudgetQuery")]
[assembly: SuppressMessage("Style", "IDE0046:Convert to conditional expression", Justification = "Reviewed - Prefer readability of the verbose form", Scope = "member", Target = "~M:AdminAssistant.Framework.Primitives.DomainEntity`1.Equals(System.Object)~System.Boolean")]
[assembly: SuppressMessage("Style", "IDE0046:Convert to conditional expression", Justification = "Reviewed - Prefer readability of the verbose form", Scope = "member", Target = "~M:AdminAssistant.Framework.Primitives.DomainEntity`1.Equals(AdminAssistant.Framework.Primitives.DomainEntity{`0})~System.Boolean")]
