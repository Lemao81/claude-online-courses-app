# 06: Learner overview

**What to build:** A signed-in learner opening the overview, or the home page, sees every course they are enrolled in as a card with thumbnail, title, author, a progress bar with percentage and a "Resume" button. Courses are ordered by last activity, falling back to enrollment time. A learner with no enrollment sees an empty state pointing to the catalog.

**Blocked by:** 05: Progress and resume

**Status:** ready-for-agent

- [ ] The overview and the signed-in home page list the learner's enrollments with progress and "Resume"
- [ ] "Resume" opens the resume lesson at its saved position
- [ ] Courses order by latest lesson activity, then by enrollment time
- [ ] With no enrollments, an empty state links to the catalog
- [ ] DB tests cover the ordering and the progress shown per course
- [ ] A Playwright spec covers the overview with progress and the empty state

## Steps

1. Add the overview query with progress and last-activity order
2. Show the overview with progress cards, Resume and the empty state
