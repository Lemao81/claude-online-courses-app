# 03: Deleting chapters and courses

**What to build:** An author removes a chapter without losing its lessons, which move to the end of the course-level lessons, and deletes a draft that nobody has ever enrolled in. Both ask for confirmation first. The issue also brings the test setup for server rules.

**Blocked by:** 01: Outline with course-level lessons

**Status:** resolved

- [x] Removing a chapter appends its lessons to the course-level lessons in their chapter order, in one transaction
- [x] The confirmation names how many lessons move, and says nothing about moving when the chapter is empty
- [x] Chapter numbers stay consecutive after a removal
- [x] Every draft on My Courses has a Delete control with a confirmation
- [x] The server refuses to delete a course that is not a draft or has an enrollment
- [x] Deleting a course soft-deletes its thumbnail and videos and enqueues their deletion
- [x] DB tests cover removing a chapter and deleting a course, each test inside a rolled-back transaction

## Steps

1. Set up Vitest for server rules
2. Add deleting a chapter, moving its lessons to the course level
3. Add the "Remove chapter" control
4. Add deleting a draft that never had an enrollment
5. Add the "Delete course" control on My Courses
