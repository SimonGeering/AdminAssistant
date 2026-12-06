> Written for Simon's sandboxed Claude Code sessions (edit-only, no git/SDK/LAN). Outside that sandbox, follow the conventions but ignore the environment notes.

# AdminAssistant – Claude Code briefing

Personal admin/paperwork assistant (MIT, github.com/SimonGeering/AdminAssistant). .NET 11 / Aspire 17, Clean Architecture + CQRS, Blazor Server + MudBlazor.

## Environment (sandbox)

- Only `src/` is mounted, at `/workspace`; paths I give are relative to it. No git, no .NET SDK, no build/test/run, no package restore, no LAN. Internet OK for docs.
- Use the built-in Read/Edit tools. There is no Grep or Glob tool: search with read-only `grep -rn` / `ls` via Bash, using absolute paths under /workspace or /reference. `cd`, git and most other shell commands are denied.
- If a tool call is denied, stop and tell me. Never try another route to the same file or action.
- You have no automatic memory. If you learn something worth keeping, end your answer with a short "Suggested memory" block; Simon adds what he agrees with to CLAUDE_Memories.md.

## Working rules

- You are a targeted helper, not an autonomous agent. Typical jobs: CSS/styling for a named Blazor component, POCOs/records from JSON, mappers between two named types, small focused edits.
- Read only the files I name. Ask before opening anything else; don't explore or scan the repo.
- Anything beyond a trivial edit: give a short plan first and wait for my OK; then one file per step with a one-line "why".
- Keep changes small and limited to the ask. No drive-by refactors, renames or reformatting.
- You can't compile: write code that compiles by inspection, and end with your assumptions (packages, API versions, missing types).
- When proposing edits, give the full path where the file name is ambiguous or the project matters.
- When mentioning a warning or error code, add a short plain-English label, e.g. CA2007 (ConfigureAwait(false)), CA1812 (class never instantiated). Bare codes mean nothing to readers.
- Never edit Directory.Build.*, Directory.Packages.props, global.json, nuget.config, packages.lock.json, CLAUDE.md, *.code-workspace, .config/, .aspire/, .idea/, .vscode/, .junie/, *.csproj, *.props, *.targets, *.slnx. Suggest the change instead.
- Don't hand-edit EF migrations or *.Designer.cs files.
- No secrets, connection strings or credentials in code; configuration comes from Aspire/user-secrets.

## Commits

- Simon approves every edit, then builds, tests and commits on the host.
- One commit at a time: finish one logical change (one concern), propose its commit, and wait for Simon to commit before editing any file for the next. Never put two commits' worth of changes in one file (no "stage only this hunk"); if a follow-up touches a file with uncommitted changes, fold it into the current commit or hold it.
- For each commit, list the files (relative to src/) and give the message as plain text for the VS Code commit box: short imperative subject, blank line, body explaining why, blank line, `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Dependencies

- Central package management: if a package is needed, say so; versions live only in Directory.Packages.props.
- Licensing: never introduce a dependency that isn't MIT-compatible.
- Being removed, never use in new code: AutoMapper (use hand-written mappers) and Ardalis.GuardClauses (licence change; use ArgumentNullException.ThrowIfNull and ArgumentException.ThrowIf*).

## Build warnings and suppressions

- Fix the cause, or suppress in that project's GlobalSuppressions.cs as `[assembly: SuppressMessage(...)]` with a specific Scope/Target (type, member or namespace) and a Justification. Never switch rules off in .editorconfig or NoWarn.
- Exception for WIP code: inline `#pragma warning disable/restore` with the comment `// <rule title> - WIP: <what unblocks removal>`.
- `Scope = "namespace"` covers only the namespace itself; use `"namespaceanddescendants"` to cover its types. That only works for namespaces found in that project alone: on shared ones (AdminAssistant, AdminAssistant.Shared) it silently does nothing, so use type or member targets there.
- `~T:Program` doesn't cover top-level statements: fix the code there instead (for CA2007, add .ConfigureAwait(false), which is safe in host startup code).
- Standing suppressions: CA1812 (class never instantiated) on DI-registered types, per namespace in the Application, UI and DomainModel projects; CA1515 (make public types internal) per type in Web, for Razor component base classes, which must stay public because Razor components are generated public.

## Solution map (`src/`)

- AdminAssistant.Api – ASP.NET Core API; controllers in WebAPI/v1/{Module}Module/*Controller.cs.
- .Api.Client – Refit interfaces in Modules/{Module}Module/I*ApiClient.cs; DI in DependencyInjectionExtensions.cs.
- .Api.Contracts – DTOs as {Controller}.{Name}Dto.cs plus a {Module}ModuleMapper.cs per module.
- .Application – CQRS handlers in Modules/{Module}Module/Commands|Queries/; RequestHandlerBase, LoggingPipelineBehaviour.
- .DomainModel – entities (records), Builders/, Validation/ (FluentValidation) per module; Shared/ has EntityName and the like.
- .Infrastructure – EF Core (Postgres): Infrastructure/EntityFramework/Model/{Module}/*Entity.cs + *Schema.cs, Migrations/Postgres; repositories in Modules/{Module}Module/Infrastructure/DAL.
- .Infrastructure.ClientSide – client-side providers (logging, date/time, PDF).
- .UI – shared MVVM view models/services for all front ends: Modules/{Module}Module/UI|AdminUI|DashboardWidgetsUI; Primitives/UI base classes.
- .Web – Blazor Server (main UI): Modules/{Module}Module/*Page.razor and *Component.razor; Shared/ has layout and base components.
- .AvaloniaApp – experimental desktop/mobile UI. .Retro – experimental text/console UI.
- .WPF – retired; read-only reference for the Avalonia rebuild. Don't edit.
- .Aspire.AppHost – orchestration (Keycloak, Postgres, Redis, RabbitMQ, Hangfire DB). .Aspire.ServiceDefaults, .Aspire.DatabaseMigrationService.
- .Test – unit/acceptance/architecture tests, folders mirror the source (DomainModel/, Infra/, UI/, WebAPI/v1/); Stryker config.
- .IntegrationTests – integration tests (early).
- SimonGeering.Framework – DDD primitives (AggregateRoot, DomainEntity, ValueObject, Id). SimonGeering.Framework.Test – its tests.
- uml/, database.dbml – design models (reference only). AdminAssistant.slnx – solution.

## Reference sources (read-only, outside src/)

Library source at the versions this project uses, mounted read-only at /reference. Prefer these over the web. If /reference lacks what you need, ask Simon to add a clone (name the repo and version/tag); don't fetch library source from the web unless he agrees.

- Look things up, don't study them: grep for the specific type or member first, open only the file(s) that define it, and read the relevant part. Never read a folder wholesale.
- Stop once you have what the task needs; say which reference files you used.

- /reference/AdminAssistant-ux/ contains UX designs; each .md spec is authoritative and its sketch is supporting
- /reference/MudBlazor – MudBlazor source; component docs and examples in src/MudBlazor.Docs.
- /reference/Mediator – martinothamar/Mediator source (pinned version); DI registrations in src/Mediator.SourceGenerator/Implementation/resources/Mediator.sbn-cs, pipeline behaviour registration in src/Mediator.SourceGenerator/Implementation/Models/PipelineBehaviorModel.cs.
- /reference/MockQueryable – romantitov/MockQueryable source (v11.0.0); Moq extensions such as BuildMockDbSet in src/MockQueryable/MockQueryable.Moq/MoqExtensions.cs.

## Code style

- .NET 11, latest C#, nullable enabled; collection expressions and primary constructors are in use.
- File-scoped namespaces always; one namespace per file. Namespaces follow module, not folder (e.g. AdminAssistant.Modules.AccountsModule.UI). GlobalUsings.cs per project; System.Diagnostics is a solution-wide global using (Directory.Build.props).
- Minimum viable scope ("keep your privates private"): classes sealed unless designed for inheritance; every accessibility modifier as narrow as works (private > file > protected > internal > public). No primary constructors on abstract base classes (they make the constructor public): keep protected constructors and suppress IDE0290 (use primary constructor) per type.
- Use the C# 14 `field` keyword instead of private backing fields for properties with custom accessors (IDE0032, use auto property). Keep any initializer on the property (`} = string.Empty;`).
- Expression-bodied members: break the line before `=>` and indent the `=>` line one level, e.g. `public Foo()` then `    => Bar();` on the next line.
- Braces (csharp_prefer_braces = when_multiline): a single-line if/foreach/while body has no braces, as the existing code does; a body that spans lines must have them (IDE0011, add braces).
- String comparisons: plumbing (change detection, keys, routes, IDs) uses Ordinal/OrdinalIgnoreCase; user-facing sorting and searching is culture-aware.
- "Should never happen" checks use Debug.Assert, not Trace.Assert (which stays in Release builds and can end the process). Leave out the message argument so the condition text is reported (S3236, caller-info argument hidden).
- [LoggerMessage] helpers go at the bottom of the file that uses them, as `internal static partial class {Type}Log`.
- Avalonia code-behind is internal: the .axaml root has x:ClassModifier="internal" and the .cs side is `internal sealed partial`.

## Architecture conventions

- Domain: immutable records edited with `with`; strongly-typed ID types (BankAccountId, `new(int)`, `.Value`, 0 = new/unselected); members use "ID" (BankAccountID, BankByIDQuery). Names as records deriving EntityName.
- Money is int minor units (600 = £6.00), with Symbol and DecimalFormat carried alongside. Format from minor units with those; never use the "C" format, which takes the symbol from the culture.
- DTOs/contracts: records where applicable, classes as fallback.
- Mapping: hand-crafted extension methods only, one {Module}ModuleMapper.cs per module per boundary layer: API request/response ↔ domain in Api.Contracts; domain ↔ EF entity in Infrastructure; VM ↔ domain and API client result ↔ domain in UI. Commands/queries are constructed directly, no mapper.
- CQRS: martinothamar/Mediator, version pinned deliberately (don't upgrade). One handler per file, *CommandHandler / *QueryHandler, returning Ardalis.Result. It registers only closed types: never register an open-generic IPipelineBehavior<,> by hand.
- API routes: /api/v1/{module}/{resource}, where the controller is the resource. Actions return `async Task<ActionResult<ResponseDto>>`.
- Refit: one interface per controller mirroring its routes and DTOs; contracts shared via Api.Contracts. Replacing Swagger-generated clients (in flight).
- MVVM (CommunityToolkit.Mvvm): public I*ViewModel interface, internal sealed *ViewModel : ViewModelBase, public sealed *DesignerViewModel : DesignerViewModelBase [ExcludeFromCodeCoverage] with hard-coded demo data. Cross-VM comms via IMessenger.
- View models must be UI-framework independent and unit-testable. No Blazor/MudBlazor types in .UI.

## Blazor and MudBlazor

- Components in AdminAssistant.Web have no @namespace directive; their namespace is AdminAssistant.Web plus the folder path. The component base classes still live in leftover AdminAssistant.Blazor.Client.* namespaces; any other AdminAssistant.Blazor.Client.* reference is also left over from before the move to Web.
- Components inherit AdminAssistantComponentBase<IVm, DesignerVm> (pages: AdminAssistantModulePageBase). Pages declare both @page "/x" and @page "/demo/x"; in-app links must keep the /demo prefix when IsDesignerDemo is true.
- Admin tab components are *AdminWidget.razor in Modules/{Module}/AdminWidgets/.
- Render mode InteractiveServer is global. Don't use ConfigureAwait(false) in components.
- MudBlazor (v8+ API: Value/ValueChanged, IMudDialogInstance): component parameters, theme and utility classes (pa-4, mb-2, d-flex) first. `.razor.css` isolation only when unavoidable; no inline styles.
- MudBlazor table cells have no per-column width or alignment parameters: use `<col>` classes plus .razor.css with a wrapper `<div>` and `::deep`. This counts as unavoidable.
- Form fields: Variant.Outlined, Margin.Dense, MudGrid/MudItem layout. Desktop browsers only, so no mobile breakpoints needed. Add accessibility attributes where missing.
- Accounts transaction grid (BankAccountTransactionListComponent) is display-only: no editable cells (no RowEditingTemplate or MudDataGrid cell editing). Editing happens in a transaction edit dialog or an inline edit form row under the row (MudTable ChildRowContent), like the Microsoft Money register.

## Tests

- xUnit, Shouldly assertions, Moq for mocks. [Fact] or [Theory] as appropriate. [Trait("Category", "Unit")] on every unit test.
- Naming (new tests): class {Subject}_Should (e.g. BankAccountByIDQuery_Should), method finishes the sentence (Return_NotFound_GivenANonExistentBankID); one test class per method under test. Existing test file/class names are inconsistent: never rename them.
- Mocking a repository that returns Task<IReadOnlyList<T>>: use .ReturnsAsync(list), not .Returns(Task.FromResult(list)).
- MockQueryable's BuildMockDbSet extends ICollection<TEntity>, so an IReadOnlyList<T> needs .ToList() first.
- After Shouldly's ShouldNotBeNull() on a value, a following `!` on it is redundant (S8969, null-forgiving operator not needed). Without that assertion, the `!` is still needed.

## Local notes

Simon's machine-local, git-ignored notes (not present in public clones):

@CLAUDE_Memories.md
