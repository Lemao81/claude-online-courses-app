# 02: Public course page

**What to build:** A card in the catalog or on the landing page opens the course page, which anyone can view. It shows title, subtitle, description, thumbnail, author, price, duration, the rating summary and the **Outline** with lesson titles and durations, course-level lessons first, then chapters. A signed-out visitor sees "Sign in to buy"; the course's **Author** sees "Edit".

**Blocked by:** 01: Public catalog of all courses

**Status:** ready-for-agent

- [ ] Cards link to the course page
- [ ] The page shows details, rating summary and the outline in outline order, with lesson titles and durations only
- [ ] The outline leaves out lessons without a ready video
- [ ] Signed out, the action is "Sign in to buy"; for the author, it is "Edit" and leads to the course editor
- [ ] A draft or archived course is not found for anyone but its author
- [ ] A Playwright spec covers viewing a course page signed out and as its author

## Steps

1. Show the public course page with details and outline, linked from the cards
2. Show the course page actions for signed-out visitors and the author
