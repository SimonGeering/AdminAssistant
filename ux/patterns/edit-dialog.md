# Pattern – edit dialog

![Edit dialog sketch](edit-dialog.excalidraw.svg)

This spec is authoritative; the sketch shows intent only. Example used: Add bank account.

## Purpose

The standard modal for adding or editing something that doesn't fit an inline row: advanced options opened from the inline editor (see `list-page.md`), and records edited outside a grid.

## Layout regions

| #  | Region            | MudBlazor                                         |
|----|-------------------|---------------------------------------------------|
| 1  | Title bar         | `MudDialog` `TitleContent` + close button         |
| 2  | Fields            | `MudForm` + `MudGrid`/`MudItem`, outlined inputs  |
| 3  | Message line      | Custom field message slot under each input        |
| 4  | Field error       | Message slot, error style                         |
| 5  | Field warning     | Message slot, warning style                       |
| 6  | Form-level errors | Footer, left side                                 |
| 7  | Buttons           | `MudDialog` `DialogActions`                       |

### Region notes

1. Title bar: title by mode, "Add …" or "Edit …". The ✕ behaves exactly like Discard.
2. Fields: outlined variant, laid out on a 12-column grid. Required fields marked with `*` in the label. Tab order follows reading order.
3. Message line: every field reserves one line beneath it, whether or not it has a message, so the layout never jumps when messages appear.
4. Field error: red circle-! icon + message. Blocks Save.
5. Field warning: amber triangle-! icon + message. Does not block Save. MudBlazor has no built-in warning state, so the message slot is a small shared component used for both.
6. Form-level errors: multi-field and server-side rule failures, red circle-! + message, bottom-left beside the buttons.
7. Buttons: Discard (text button) and Save (filled, primary), bottom right. Save is the default button (Enter).

## Validation flow

| Step | What happens                                                            |
|------|-------------------------------------------------------------------------|
| 1    | Client-side rules run as fields change (FluentValidation, shared rules) |
| 2    | Save with client errors: focus moves to the first field in error        |
| 3    | Save with no client errors: dialog blocked, spinner shown (state A)     |
| 4    | Server rules run; failures come back as field or form-level messages    |
| 5    | Success: dialog closes and the calling screen refreshes the item        |

## States

| State              | Presentation                                                   |
|--------------------|----------------------------------------------------------------|
| A Server check     | Dialog content dimmed, inputs disabled, spinner + "Saving…"    |
| B Discard (dirty)  | Confirm "Discard changes?" with Keep editing / Yes             |

A clean form closes on Discard or ✕ without confirmation.

## Data shown

Defined per screen. The example: Account name, Bank, Account type, Opened on, Currency, Opening balance, On budget.

## Actions

Edit fields; Save; Discard / ✕ / Esc (with confirm when dirty).

## Rules

- Works in normal and dense spacing.
- No Delete in the dialog; deleting is done from the list page's ⋮ row menu.
- Accessibility: messages linked to their field (`aria-describedby`); error and warning icons have text alternatives; focus trapped in the dialog and returned to the opener on close.
- Money fields right-aligned, formatted with currency and 2 decimals.

## Open questions

- Edit mode: does Delete belong in this dialog's footer, or only in the list page's ⋮ menu?
