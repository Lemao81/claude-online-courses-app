# 04: Reordering the outline

**What to build:** An author drags lessons and chapters into order by a grip handle, and drags a lesson into another chapter or out to the course level. A "Move to…" menu on each lesson offers the same move from the keyboard. The new order shows at once and is undone with a message when it cannot be saved.

**Blocked by:** 01: Outline with course-level lessons, 03: Deleting chapters and courses (test setup)

**Status:** resolved

- [x] Course-level lessons, chapters and the lessons of a chapter can each be reordered by dragging
- [x] A lesson can be dropped into any other parent, including an empty chapter and an open chapter editor panel
- [x] Chapters can only be dropped among chapters
- [x] "Move to…" lists every other parent, appends the lesson to the chosen one and keeps the focus on it
- [x] A reorder rewrites the positions of its parents in one transaction, and durations follow a moved lesson
- [x] A reorder whose ids don't match the parents' current children is rejected without writing anything
- [x] A failed save restores the previous order, shows an error toast and reloads the outline
- [x] DB tests cover both reorders and their stale, foreign and duplicate ids

## Steps

1. Add chapter reordering on the server
2. Add lesson reordering and re-parenting on the server
3. Drag lessons within one parent
4. Drag lessons across parents
5. Drag chapters
6. Add the "Move to…" menu
