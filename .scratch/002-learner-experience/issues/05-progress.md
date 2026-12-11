# 05: Progress and resume

**What to build:** While a learner watches, the player saves the watched position about every ten seconds, on pause and on leaving the lesson. A lesson completes once 90% has been watched, and the learner can mark it complete or incomplete by hand. The outline shows completed lessons. Opening a course without a lesson resumes the most recently watched lesson at its saved position, or the first lesson not yet completed. In author view nothing is recorded and completion controls are hidden. The seed gains lesson progress at varied levels.

**Blocked by:** 04: Course player with access rules

**Status:** ready-for-agent

- [ ] The watched position is saved periodically, on pause and on leaving the lesson
- [ ] A lesson completes at 90% watched; the manual toggle completes and clears completion
- [ ] Completed lessons are marked in the outline
- [ ] Opening a course without a lesson redirects to the resume lesson and starts at the saved position
- [ ] Progress is completed lessons over lessons with a ready video
- [ ] No progress is recorded in author view
- [ ] The seed adds lesson progress at varied levels
- [ ] Unit and DB tests cover the completion threshold, the progress share and the resume lesson
- [ ] A Playwright spec covers completing a lesson and resuming

## Steps

1. Add saving the watched position, 90% completion, the progress share and the resume lesson
2. Save the watched position and complete lessons from the player
3. Add the manual completion toggle and completed marks in the outline
4. Redirect a course without a lesson to the resume lesson
5. Seed lesson progress
