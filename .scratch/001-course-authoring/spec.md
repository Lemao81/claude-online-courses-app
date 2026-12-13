# Course authoring

Status: resolved

Written after the build from the design session of 2026-09-16, the plan and the code. It describes what was built; the user stories are reconstructed from the decisions.

## Problem Statement

An author can create a course and edit its chapters, but cannot take it any further. Lessons that sit directly on the course have no read path, no creation path and no UI. Chapters can be neither added nor removed, nothing can be reordered, the price and thumbnail cannot be set, and there is no way to publish, withdraw or delete a course.

## Solution

Give the author one page per course that holds everything: its details, its course-level lessons and its chapters, under a sticky header with the status and the publish control. The author outlines the course before recording it, uploads videos into either zone, rearranges by dragging or from a menu, and sees what still blocks publishing. A course moves between draft and published, and archiving withdraws it for good without taking access from enrolled learners.

## User Stories

1. As an author, I want to see my course's whole outline on one page, so that I don't miss lessons that sit outside a chapter.
2. As an author, I want to put a lesson directly on a course, so that short material doesn't need an invented chapter.
3. As an author, I want to add a lesson before its video exists, so that I can outline a course before recording it.
4. As an author, I want a new lesson to appear at once and be ready for renaming, so that outlining stays quick.
5. As an author, I want to add a chapter and type its title straight away, so that I can give a long course structure.
6. As an author, I want to upload videos into the course or a chapter, so that each becomes a lesson named after its file.
7. As an author, I want to remove a chapter without losing its lessons, so that restructuring never deletes material.
8. As an author, I want to be told how many lessons will move before I remove a chapter, so that the result doesn't surprise me.
9. As an author, I want to delete a draft nobody has ever enrolled in, so that abandoned courses don't pile up.
10. As an author, I want deletion refused once a learner has enrolled, so that nobody loses access they were granted.
11. As an author, I want to drag lessons and chapters into order, so that the outline follows my teaching.
12. As an author, I want to drag a lesson into another chapter or out to the course level, so that I can restructure freely.
13. As an author, I want to move a lesson from a menu, so that I can restructure with the keyboard.
14. As an author, I want a failed reorder undone on screen with a message, so that I never trust an order that wasn't saved.
15. As an author, I want my course details saved as I edit, so that there is no save button to forget.
16. As an author, I want to change the price at any time, so that pricing isn't fixed at publishing.
17. As an author, I want to upload and replace a thumbnail, so that my course is recognisable.
18. As an author, I want to see which lessons still lack a video and jump to them, so that I know what to do before publishing.
19. As an author, I want publishing refused until every lesson has a ready video, so that a course is complete when it goes live.
20. As an author, I want to return a published course to draft, so that I can rework it.
21. As an author, I want to archive a course after a clear warning, so that I can withdraw it permanently.
22. As a learner, I want to keep my access when a course is archived, so that what I was granted stays mine.
23. As an author, I want an archived course to be read-only, so that it is clear it can no longer change.
24. As an author, I want archived courses listed last, so that my current work comes first.
25. As an author, I want to replace a lesson's video, so that I can fix a recording without recreating the lesson.

## Implementation Decisions

### Outline

- Course-level lessons were built first, because nothing could be dragged, published or priced around them while they had no read path and no UI.
- The outline has two zones, per [ADR-0001](../../docs/adr/0001-two-zone-course-outline.md): course-level lessons first, then chapters. Every parent orders its own children, so `lessons.position` is read as parent-scoped. This needed no migration, and both existing position indexes stay correct.
- One read path loads both zones: `getAuthoredCourseOutline` returns the course with its `lessons` and its `chapters`. It replaces `getAuthoredCourseWithChapters`, which only loaded chapters.
- Deletion leaves position gaps. New items take the highest position plus one, and the next reorder of that parent rewrites `0..n`. Chapter numbers in the UI therefore come from list order, not from `position`.

### Lessons and chapters

- A lesson holds at most one video and may exist without one. Creating a lesson and attaching a video are separate operations: `createLesson` makes a titled empty lesson, `completeVideoUpload` attaches an asset to an existing lesson.
- "Add lesson" creates "Untitled lesson" immediately and opens its title for inline editing, without a dialog.
- A dropped or picked video is uploaded first, then its lesson is created, titled from the file name, and the video attached. A failed upload so leaves no empty lesson behind. The first uploaded lesson opens for renaming.
- "Add chapter" appends "Untitled chapter" and opens its editor panel with the title focused.
- "Add lesson" and the video upload appear under the course-level lessons and in the open editor panel of a chapter.
- Both zones share the editing lesson row. A chapter whose panel is closed shows a lighter row with only the drag handle and the move menu, and an archived course a plain one without controls.
- Removing a chapter appends its lessons to the end of the course-level lessons, in their chapter order, in one transaction. The confirmation names how many lessons move.

### Reordering

- A reorder sends the whole new order of one parent, and the server rewrites its positions in a transaction. Moving a lesson to another parent is the same operation with both parents' lists, and recomputes durations.
- A stale reorder is rejected: the sent ids must match the current children of the named parents exactly. On a mismatch nothing is written and the author sees "The outline changed".
- Dragging uses a grip handle per row and `@dnd-kit/react`. It updates optimistically; on failure it rolls back, shows an error toast and reloads the outline.
- Lessons drop into the course-level list or any chapter's list, including an empty chapter and an open editor panel. Chapters reorder only among chapters.
- The "Move to…" menu on each lesson offers the same re-parenting from the keyboard, appending the lesson to its new parent and keeping the focus on it.

### Details, price and thumbnail

- Course-level controls live on one page as stacked sections: Details, Lessons, Chapters.
- Details save automatically and surface errors only. Title, subtitle and description save once typing stops; the price saves on blur, so a half-typed price never shows an error. Every save sends all four fields.
- Title and subtitle are required. The price is 0 or more, below 100,000,000, with at most two decimals, in USD only. The text fields have no length limit.
- A price of 0 means free. The price may change at any time, whatever the course's status, because an enrollment records the price at the moment access was granted ([ADR-0002](../../docs/adr/0002-enrollment-is-an-access-grant.md)).
- A thumbnail reuses the shape of the video pipeline: a presigned upload URL, an asset of kind `image` and a bucket of its own. Replacing one soft-deletes the old asset and enqueues its deletion.
- Thumbnails are JPEG, PNG or WebP up to 5 MB, checked in the browser and again on the server against the stored file. They are shown at 16:9, filling the frame, with no cropping tool and no way to remove one without replacing it.

### Lifecycle

- Publishing requires at least one lesson, and a ready video on every lesson. A missing thumbnail or a price of 0 never blocks it; the header only notes "This course is free".
- The publish button is never disabled. An unready course shows a readiness checklist above the Lessons section, and publishing it is refused with the reason.
- The header shows the number of lessons missing a video and leads to the checklist, where each item jumps to its lesson. Both disappear once nothing is missing.
- The publish rule applies only at the moment of publishing. A published course may gain empty lessons or lose videos; the count then shows as a warning beside Unpublish, and learners are to see only lessons with a ready video.
- `publishCourse`, `unpublishCourse` and `archiveCourse` are separate server functions. Draft becomes published, published returns to draft, and either can be archived. Archived is final.
- `publishedAt` is set on every publish, so a returning course sorts as new in the catalog.
- Unpublishing needs no confirmation. Archiving sits in the header's overflow menu, away from Publish, and its dialog says that it is permanent and that enrolled learners keep their access.
- An archived course is read-only. The server enforces this, not only the UI: every content change checks the author and the status before writing. A change already past that check when the archive commits may still land; locking the course row for it was judged not worth the cost. A new version of an archived course is a new course.
- Only a draft that has never had an enrollment can be deleted. My Courses offers Delete on every draft, and the server refuses it when an enrollment exists. Deleting soft-deletes the course's assets and enqueues their deletion.
- My Courses lists archived courses last, dimmed, with "View" in place of "Edit". It has no filters.

### Replacing a video

- "Replace video" uploads a new asset and attaches it to the existing lesson through `completeVideoUpload`. The old asset is soft-deleted and its deletion enqueued. Title and position stay, and a failed upload leaves the old video in place.
- A lesson without a video offers "Upload video" through the same control.

## Testing Decisions

- Vitest covers the server rules: the publish rule, status changes, stale reorders, moving a removed chapter's lessons, and the guard on deleting a course. Tests check the resulting rows and the refusals, not how a rule gets there.
- The rules are functions that take the database or a transaction, so tests call them without signing in. They run against a throwaway Postgres container, migrated once per run, with each test inside a transaction that is rolled back.
- The upload completion steps for thumbnails and videos run against a throwaway storage container as well.
- Pure rules, such as readiness, moving a lesson within the outline and comparing id sets, have unit tests without a database.
- There are no component tests. The flows through the browser were covered later by [002 Playwright end-to-end tests](../002-playwright-e2e/spec.md).

## Out of Scope

- Everything learner-facing: the catalog, the public course page, the player, progress, reviews, tags and search. These followed in [003 Learner experience](../003-learner-experience/spec.md).
- The toggle for preview lessons (`isFreePreview`). It was deferred, not dropped, until there is a learner experience to preview into.
- Payments. An enrollment is an access grant, and payments come later as a record of their own.
- Currencies other than USD.

## Further Notes

- The vocabulary settled in the design session lives in the [glossary](../../GLOSSARY.md).
- ADRs were kept for decisions that are hard to reverse, surprising and a real trade-off. ADR-0001 was written before the build started.
