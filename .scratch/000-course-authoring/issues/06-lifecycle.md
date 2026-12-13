# 06: Lifecycle

**What to build:** An author sees the course's status in a sticky header and publishes, unpublishes or archives it from there. Until every lesson has a ready video, a checklist names what is missing and publishing is refused. An archived course can be viewed but no longer changed.

**Blocked by:** 02: Creating lessons and chapters, 04: Reordering the outline, 05: Course details and thumbnail

**Status:** resolved

- [x] Publishing is refused without a lesson or while any lesson lacks a ready video, and the author is told why
- [x] Every publish sets the publishing date anew
- [x] Only a published course can return to draft, without confirmation
- [x] A draft or a published course can be archived; the dialog says that this is permanent and that enrolled learners keep their access
- [x] The header stays in view and shows the title, the status, the publish control and a note when the course is free
- [x] The header's missing-video count leads to the checklist, and each item there jumps to its lesson; both disappear when nothing is missing
- [x] On a published course the count shows as a warning
- [x] The server rejects every content change to an archived course
- [x] The editor shows an archived course's details and outline without any controls
- [x] My Courses lists archived courses last, dimmed, with "View" in place of "Edit"
- [x] Tests cover the readiness rule and every allowed and refused status change

## Steps

1. Add the course readiness rule
2. Add publishing, unpublishing and archiving on the server
3. Add the sticky header with status and publish control
4. Add the readiness checklist
5. Add "Archive course" to the header's overflow menu
6. Reject changes to archived courses on the server
7. Show archived courses read-only in the editor
8. List archived courses last on My Courses
