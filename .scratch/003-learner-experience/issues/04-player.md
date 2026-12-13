# 04: Course player with access rules

**What to build:** An enrolled learner opens a course from "Go to course" and lands in the player: the outline beside the current lesson's video, streamed through a presigned download URL valid for one hour. Lessons without a ready video are left out. Anyone who may not watch the course is redirected to the course page. Access holds whatever the course status (ADR-0003). The course editor's overflow menu gains "View as learner", which opens the author's own course in the player.

**Blocked by:** 03: Enrolling through the simulated buy dialog

**Status:** ready-for-agent

- [ ] The player shows the outline and plays the selected lesson's video
- [ ] Lessons without a ready video do not appear in the player
- [ ] A signed-in user without an enrollment, or a signed-out visitor, is redirected to the course page
- [ ] An enrolled learner keeps access after the course returns to draft or is archived
- [ ] The author can open their own course through "View as learner"
- [ ] Video URLs are issued only to enrolled learners and the course's author
- [ ] DB or unit tests cover the may-watch access check
- [ ] A Playwright spec covers playing a lesson, the redirect for a non-enrolled user and access after archiving

## Steps

1. Add the may-watch access check and the lesson video URL
2. Add the player page with outline and video, redirecting users who may not watch
3. Add "View as learner" to the course editor's menu
