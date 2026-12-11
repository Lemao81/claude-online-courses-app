# 14: Author stats on My Courses

**What to build:** Each course on My Courses gains a stats area, collapsed by default and expanded on click, showing its enrollments, revenue at list price as the sum of enrollment price snapshots, its rating with review count, and the average **Progress** of its learners.

**Blocked by:** 05: Progress and resume

**Status:** ready-for-agent

- [ ] The stats area is collapsed by default and expands on click
- [ ] It shows enrollment count, revenue labelled "at list price", rating with review count and average progress
- [ ] Courses without enrollments show zero counts and no average progress
- [ ] DB tests cover the stats figures
- [ ] A Playwright spec covers expanding the stats area

## Steps

1. Add the author stats query
2. Show the collapsible stats area on My Courses
