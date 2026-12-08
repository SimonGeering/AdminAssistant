# AdminAssistant UX designs

Sketch-level screen designs for the Blazor Server UI (desktop only, MudBlazor).

## Conventions

- Each design is a pair: `name.excalidraw.svg` (picture, editable in Excalidraw) + `name.md` (spec).
- **The spec is authoritative.** The sketch shows intent and rough layout, not pixels or colours.
- Canvas: desktop, ~1440×900. No mobile/responsive views.
- Screens reference patterns rather than re-describing them.

## Layout

- `shell/` – app frame: nav drawer, top bar, user/sign-in.
- `patterns/` – reusable designs: list page, edit dialog, inline register row.
- `screens/<module>/` – individual screens, e.g. `screens/accounts/`.

## Spec template

Purpose · Layout regions · MudBlazor components per region · Data shown · Actions · Patterns used · Open questions

## Index

| Area     | Design                                        | Status |
|----------|-----------------------------------------------|--------|
| Shell    | [shell](shell/shell.md)                       | Draft  |
| Pattern  | [list page](patterns/list-page.md)            | Draft  |
| Pattern  | [edit dialog](patterns/edit-dialog.md)        | Draft  |
