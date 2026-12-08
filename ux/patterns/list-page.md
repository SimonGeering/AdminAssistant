# Pattern – list page

![List page sketch](list-page.excalidraw.svg)

This spec is authoritative; the sketch shows intent only. Example used: the Accounts transaction register.

## Purpose

The standard page for a module's records: a searchable grid inside a card, with add, inline edit and delete. Most module screens are built from this pattern.

## Layout regions

| #  | Region          | MudBlazor                                          |
|----|-----------------|----------------------------------------------------|
| 1  | Page header     | Shell slot (title, subtitle, page actions)         |
| 2  | Card toolbar    | `MudPaper` / `MudCard` + `MudToolBar`              |
| 3  | Grid            | `MudTable`                                         |
| 4  | Row actions     | `MudIconButton` (edit) + `MudMenu` (⋮)             |
| 5  | Inline editor   | `MudTable` `RowEditingTemplate`                    |
| 6  | Pager           | `MudTablePager`                                    |
| 7  | Side bar panels | Shell side bar, `MudExpansionPanels` + `MudList`   |

### Region notes

1. Page header: page-level actions only (e.g. Upload). List actions belong in the card toolbar.
2. Card toolbar: list title on the left; search, refresh (icon button) and primary **+ ADD** on the right. Refresh and Add move here from the old card footer. Search filters the grid's rows client-side as the user types (`MudTable` `Filter` function). It is separate from the global search in the shell.
3. Grid: amounts right-aligned, formatted as currency with 2 decimals (£ for GBP). Dates in the user's short date format. Sortable columns where useful.
4. Row actions: ✎ edit and a ⋮ menu holding Delete (and any later row actions). Muted until the row is hovered or focused. Each icon button has an `aria-label`.
5. Inline editor: clicking ✎ expands that row into an editor with outlined fields in the same column positions, Cancel and primary Save at the bottom right. The inline editor is the standard way to edit any grid row: it covers the basic fields only. Advanced options (fields or related data that don't fit in a row) are buttons in the editor's footer, on the left, each opening its own dialog per the edit dialog pattern. While editing, other rows hide their actions and the toolbar (search, refresh, add) is disabled. Validation follows the edit dialog pattern: reserved space under each field for messages, form-level errors on a full-width line just above the editor's footer (the footer's left side holds the advanced-option buttons), UI blocked with a spinner while server rules run. Add uses the same editor as a new row at the top.
6. Pager: shown only when rows exceed one page.
7. Side bar panels: where a list depends on a parent selection (Accounts: which account), screen-owned side bar panels act as the picker. Selected item highlighted. Each panel can have its own + ADD.

## States

| State          | Presentation                                              |
|----------------|-----------------------------------------------------------|
| A Empty        | Muted message ("No transactions yet") + primary + ADD     |
| B Loading      | Progress bar under the toolbar + skeleton rows            |
| C Delete       | Confirm dialog naming the record; red Delete, Cancel      |

## Data shown

Defined per screen. The Accounts example: Date, Payee, Description, Credit, Debit, Balance.

## Actions

Search; refresh; add; edit (inline); delete (with confirm); page; select parent item in the side bar.

## Rules

- Works in normal and dense spacing (`Dense` on grid and fields).
- Keyboard: Enter saves, Esc cancels the inline editor; focus returns to the edited row.
- Every grid uses the inline editor for basic edits; each screen spec lists which advanced-option buttons its editor has.

## Open questions

- Client-side filtering only sees rows already loaded. Large lists (a long transaction history) need either everything loaded (with virtualisation) or a server-side fallback.
