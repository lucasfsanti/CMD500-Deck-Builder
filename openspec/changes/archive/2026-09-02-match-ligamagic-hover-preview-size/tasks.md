## 1. Resize the hover preview

- [x] 1.1 In `extension/src/ui/panel.css`, change `.lmde-hover-preview`'s `width`/`height` from `210px`/`294px` to `312px`/`445px`. Verify by inspecting the rule directly (`grep -n -A5 "lmde-hover-preview" extension/src/ui/panel.css`) and, if feasible, a quick live check that the popup box now renders at 312×445 while hovering a List-view row.
