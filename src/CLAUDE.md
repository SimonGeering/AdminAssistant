> Written for Simon's sandboxed Claude Code sessions (edit-only, no git/SDK/LAN). Outside that sandbox, follow the conventions but ignore the environment notes.

# AdminAssistant – Claude Code briefing

Personal admin/paperwork assistant (MIT, github.com/SimonGeering/AdminAssistant). .NET 11 / Aspire 17, Clean Architecture + CQRS, Blazor Server + MudBlazor.

## Working rules

- Sandbox: only `src/` is mounted. No git, no .NET SDK, no build/test/run, no package restore, no LAN. Internet OK for docs.
- You have no automatic memory. If you learn something worth keeping, end your answer with a short "Suggested memory" block; Simon adds what he agrees with to CLAUDE_Memories.md.
- If /reference lacks the source or docs you need, ask Simon to add a clone (name the repo and the version/tag). Don't fetch library source from the web unless he agrees.
- Simon approves every edit, then builds, tests and commits on the host.
- You are a targeted helper, not an autonomous agent. Typical jobs: CSS/styling for a named Blazor component, POCOs/records from JSON, mappers between two named types, small focused edits.
- Read only the files I name. Ask before opening anything else. Don't explore or scan the repo.
- Paths I give are relative to `src/` (mounted at `/workspace`). Use the built-in Read/Edit tools; for searches, read-only grep/ls via Bash with absolute paths.; the shell is mostly blocked.
- If a tool call is denied, stop and tell me. Never try another route to the same file or action.
- For anything beyond a trivial edit: give a short plan first and wait for my OK; then one file per step with a one-line "why".
- No secrets, connection strings or credentials in code; configuration comes from Aspire/user-secrets.
- Keep changes small and limited to the ask. No drive-by refactors, renames or reformatting.
- You can't compile: write code that compiles by inspection. When you've written code, end with your assumptions (packages, API versions, missing types).
- Never edit Directory.Build.*, Directory.Packages.props, global.json, nuget.config, packages.lock.json, CLAUDE.md, *.code-workspace, .config/, .aspire/, .idea/, .vscode/, .junie/, *.csproj, *.props, *.targets, *.slnx. Suggest the change instead.
- Central package management: if a package is needed, say so; versions live only in Directory.Packages.props.
- Licensing: never introduce a dependency that isn't MIT-compatible. Don't upgrade the mediator library; the version is pinned deliberately.
- Don't hand-edit EF migrations or *.Designer.cs files
- Build warnings: fix the cause, or suppress in that project's GlobalSuppressions.cs as [assembly: SuppressMessage(...)] with a specific Scope/Target (type, member or namespace) and a Justification Never switch rules off in .editorconfig or NoWarn.
- When mentioning a warning or error code, add a short plain-English label next to it, e.g. CA2007 (ConfigureAwait(false)), CA1812 (class never instantiated). Bare codes mean nothing to readers.
- Commits: after each block of work, propose logical, small commits (one concern each). For each, list the files (paths relative to src/) and give the message as plain text for the VS Code commit box: short imperative subject, blank line, body explaining why, blank line, `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Simon stages, builds, tests and commits on the host.
- When proposing edits to files list the full path where the file name is ambiguous or context of which project it is in helps understanding.
- No dedicated Grep or Glob tool in these sessions, but grep -rn through Bash works for read-only searches of /workspace.
- Expression-bodied members: break the line before `=>` and indent the `=>` line one level, e.g. `public Foo()` then `    => Bar();` on the next line.
- Minimum viable scope everywhere ("keep your privates private"): classes sealed unless designed for inheritance, every accessibility modifier as narrow as works (private > file > protected > internal > public). Don't use primary constructors on abstract base classes, because they make the constructor public; keep protected constructors and suppress IDE0290 (use primary constructor) per type.
- Use the C# 14 field keyword instead of private backing fields for properties with custom accessors (IDE0032, use auto property). Keep any initializer on the property (} = string.Empty;).
- One commit at a time: finish a logical change, give its commit message, and wait for Simon to commit before editing any file for the next change. Never put two commits' worth of changes into the same file at once (no "stage only this hunk"); if a follow-up touches a file that still has uncommitted changes, propose it as part of the current commit or hold it until that commit is done.
- String comparisons: plumbing (change detection, keys, routes, IDs) uses Ordinal/OrdinalIgnoreCase; user-facing sorting and searching is culture-aware.
- Braces: csharp_prefer_braces = when_multiline:warning (src/.editorconfig). A single-line if/foreach/while body leaves them out, as the existing code does; a body that spans lines must have them (IDE0011, add braces).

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

Library source at the versions this project uses, mounted read-only at /reference. Prefer these over the web.

- Look things up, don't study them: Grep/Glob for the specific type or member first, open only the file(s) that define it, and read the relevant part. Never read a folder wholesale.
- Stop once you have what the task needs; say which reference files you used.

- /reference/MudBlazor – MudBlazor source; component docs and examples in src/MudBlazor.Docs.
- /reference/Mediator – martinothamar/Mediator source (pinned version); DI registrations in src/Mediator.SourceGenerator/Implementation/resources/Mediator.sbn-cs, and pipeline behaviour registration in src/Mediator.SourceGenerator/Implementation/Models/PipelineBehaviorModel.cs.
- /reference/MockQueryable – romantitov/MockQueryable source (v11.0.0); Moq extensions such as BuildMockDbSet in src/MockQueryable/MockQueryable.Moq/MoqExtensions.cs.

## Conventions

- .NET 11, latest C#, nullable enabled; collection expressions and primary constructors are in use.
- File-scoped namespaces always; one namespace per file. Namespaces follow module, not folder (e.g. AdminAssistant.Modules.AccountsModule.UI). GlobalUsings.cs per project.
- Domain: immutable records edited with `with`; strongly-typed ID types (BankAccountId, `new(int)`, `.Value`, 0 = new/unselected); members use "ID" (BankAccountID, BankByIDQuery). Names as records deriving EntityName.
- Money is int minor units (600 = £6.00), with Symbol and DecimalFormat carried alongside.
- DTOs/contracts: records where applicable, classes as fallback.
- Mapping: hand-crafted extension methods only, one {Module}ModuleMapper.cs per module per boundary layer: API request/response ↔ domain in Api.Contracts; domain ↔ EF entity in Infrastructure; VM ↔ domain and API client result ↔ domain in UI. Commands/queries are constructed directly, no mapper. Moving off AutoMapper: never use it in new code.
- CQRS: one handler per file, *CommandHandler / *QueryHandler, returning Ardalis.Result. Moving off MediatR: keep the existing handler shape, add no new MediatR features.
- API routes: /api/v1/{module}/{resource}, where the controller is the resource. Actions return `async Task<ActionResult<ResponseDto>>`.
- Refit: one interface per controller mirroring its routes and DTOs; contracts shared via Api.Contracts. Replacing Swagger-generated clients (in flight).
- MVVM (CommunityToolkit.Mvvm): public I*ViewModel interface, internal sealed *ViewModel : ViewModelBase, public sealed *DesignerViewModel : DesignerViewModelBase [ExcludeFromCodeCoverage] with hard-coded demo data. Cross-VM comms via IMessenger.
- View models must be UI-framework independent and unit-testable. No Blazor/MudBlazor types in .UI.
- Blazor: components inherit AdminAssistantComponentBase<IVm, DesignerVm> (pages: AdminAssistantModulePageBase). Pages declare both @page "/x" and @page "/demo/x"; in-app links must keep the /demo prefix when IsDesignerDemo is true.
- Render mode InteractiveServer is global. Don't use ConfigureAwait(false) in components.
- MudBlazor (v8+ API: Value/ValueChanged, IMudDialogInstance): component parameters, theme and utility classes (pa-4, mb-2, d-flex) first. `.razor.css` isolation only when unavoidable; no inline styles.
- Form fields: Variant.Outlined, Margin.Dense, MudGrid/MudItem layout. Desktop browsers only, so no mobile breakpoints needed. Add accessibility attributes where missing.
- Tests: xUnit, Shouldly assertions, Moq for mocks. [Fact] or [Theory] as appropriate. [Trait("Category", "Unit")] on every unit test.
- Test naming (new tests): class {Subject}_Should (e.g. BankAccountByIDQuery_Should), method finishes the sentence (Return_NotFound_GivenANonExistentBankID); one test class per method under test. Existing test file/class names are inconsistent: never rename them.

@CLAUDE_Memories.md
