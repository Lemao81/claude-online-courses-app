# 07: Bookmarks and the Shelf

**What to build:** A learner bookmarks a course on their overview, which moves it into a Bookmarked section on top; removing the bookmark moves it back. A learner shelves a course, which takes it off the overview and clears its bookmark; the Shelf page, nested under Overview in the sidebar, lists shelved courses with their progress and an "Unshelve" action. Shelved courses stay fully playable. The seed gains bookmarked and shelved enrollments.

**Blocked by:** 06: Learner overview

**Status:** ready-for-agent

- [ ] Enrollments record when they were bookmarked and when they were shelved
- [ ] Bookmarked courses appear only in the Bookmarked section, above the other courses
- [ ] Shelving removes the course from the overview and clears its bookmark; a shelved course cannot be bookmarked
- [ ] The Shelf page lists shelved courses with progress; unshelving returns the course unbookmarked
- [ ] Shelved courses remain playable
- [ ] The sidebar shows Overview with Shelf beneath it, and Courses with My Courses beneath it
- [ ] The seed adds bookmarked and shelved enrollments
- [ ] DB tests cover the bookmark and shelve rules
- [ ] A Playwright spec covers bookmarking, shelving and unshelving

## Steps

1. Add the bookmark and shelve marks with their rules
2. Show the Bookmarked section and the bookmark actions
3. Add shelving and the Shelf page with its sidebar item
4. Seed bookmarked and shelved enrollments
