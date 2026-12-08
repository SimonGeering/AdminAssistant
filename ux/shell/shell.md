# Shell – app frame

![Shell sketch](shell.excalidraw.svg)

This spec is authoritative; the sketch shows intent only.

## Purpose

The frame around every screen: navigation, global tools, page header slot and a screen-owned side bar. Desktop only.

## Layout regions

| #  | Region             | MudBlazor                                         |
|----|--------------------|---------------------------------------------------|
| 1  | Nav drawer (left)  | `MudDrawer` (Mini variant) + `MudNavMenu`         |
| 2  | Global search      | `MudTextField` with search adornment, in app bar  |
| 3  | Notifications      | `MudIconButton` + `MudBadge`                      |
| 4  | Display settings   | `MudMenu` on cog `MudIconButton`                  |
| 5  | Account            | `MudMenu` / `MudPopover` on `MudAvatar`           |
| 6  | Page header        | Shell slot, filled by each page                   |
| 7  | Side bar (right)   | `MudDrawer` (`Anchor.End`) + `MudExpansionPanels` |
| 8  | Content            | `MudMainContent`, filled by each page             |

### Region notes

1. Nav drawer: flat list, no groups. Hamburger in the app bar toggles full ↔ mini. Mini shows icons only, each with a `MudTooltip` and `aria-label`.
2. Global search: searches across all modules (server-side, Postgres fuzzy search or similar). Results appear in an overlay under the search box, grouped by module, separate from the current screen's grid (state D). Each module registers a search provider (queries its own schema) and a result handler with the shell, the same way modules register dashboard widgets. Opening a result navigates to the module's main screen by URL (e.g. `/accounts?account=…&transaction=…`), and the module's handler acts on the parameters, so results work with back, bookmarks and new tabs. Keyboard: ↑↓ select, Enter open, Esc close.
3. Notifications: unread count badge. Panel content TBD.
4. Display settings: two `MudSwitch`es, dark mode and dense spacing. Per user.
5. Account: Google/M365-style popout showing email, avatar and greeting, with "Manage your account" (Keycloak account console) and Sign out (OIDC sign-out).
6. Page header: title, optional subtitle and page-level actions (right-aligned). No breadcrumbs for now.
7. Side bar: content is owned by each screen, zero or more collapsible panels. Collapses to a strip via the arrow button.
8. Content: built from `patterns/`.

## Nav items (in order)

Dashboard, Mail, Calendar, Contacts, Tasks, Notes, Accounts, Assets, Billing, Budget, Scheduled Payments, Documents, Grocery, Reports, Admin.

## Data shown

User display name, email and initials/avatar (from OIDC claims); notification unread count.

## Actions

Toggle drawer; navigate; search; open notifications; toggle dark mode / dense; manage account; sign out; collapse/expand side bar.

## Rules

- Layouts must work in both normal and dense spacing; use MudBlazor `Dense` settings, not pixel sizes.
- Both light and dark themes; the sketch is drawn on white for readability only.
- Accessibility: every icon-only control gets an `aria-label` and tooltip.

## Open questions

- Global search: result ranking across modules, and the maximum results shown per module.
- Notifications: what is listed and where it links to.
- Modules that may not apply to a personal-only version (originally home/work modes).
