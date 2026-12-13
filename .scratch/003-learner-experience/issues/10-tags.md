# 10: Tags

**What to build:** An **Author** gives a course **Tags** in the editor's Details section through a tags input that auto-saves on change and suggests existing tags while typing. Tags show on the course page and as chips on catalog cards. The seed gains tags on every seeded course.

**Blocked by:** 02: Public course page

**Status:** ready-for-agent

- [ ] A course holds at most ten tags of one to thirty characters after trimming
- [ ] Tags match case-insensitively through their normalized form; the first spelling becomes the display text
- [ ] Existing tags are suggested by prefix while typing
- [ ] Tags auto-save on change like the other details
- [ ] Tags appear on the course page and on catalog cards
- [ ] The seed adds tags to every seeded course
- [ ] DB tests cover setting tags, normalization and the limits
- [ ] A Playwright spec covers adding and removing tags

## Steps

1. Add setting tags with normalization, limits and suggestions
2. Add the Tags field to the course details
3. Show tags on the course page and cards, and seed tags
