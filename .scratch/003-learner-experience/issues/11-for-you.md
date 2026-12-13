# 11: For you section

**What to build:** A signed-in learner with enrollments sees a "For you" section first in the catalog, with up to eight published courses sharing the most tags with the courses they are enrolled in, shelved ones included. Courses they are enrolled in or authored are left out. Without matches the section is absent.

**Blocked by:** 03: Enrolling through the simulated buy dialog; 09: Recently published and Most popular sections; 10: Tags

**Status:** ready-for-agent

- [ ] For you ranks by number of shared tags, then rating, then publish time, and shows at most eight courses
- [ ] Enrolled and own courses never appear in For you
- [ ] Shelved enrollments count towards the learner's interests
- [ ] The section is absent when it has no courses, including for learners without enrollments
- [ ] DB tests cover ranking and exclusions
- [ ] A Playwright spec covers the section appearing after enrolling

## Steps

1. Add the For you ranking
2. Show the For you section in the catalog
