# 01: Public catalog of all courses

**What to build:** Signed out or signed in, a visitor opens the catalog and sees every **Published** course newest first as a card showing thumbnail, title, subtitle, author, rating, duration and price. The signed-out landing page shows a short hero, the newest published courses and a "See all" link to the catalog. Test builders for a published course whose lessons have ready videos are added for both the end-to-end fixtures and the DB factories, so later slices can reuse them.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] The catalog lists all published courses, newest publish time first, and no draft or archived course
- [ ] The catalog works signed out and signed in
- [ ] Each card shows thumbnail, title, subtitle, author, rating, duration and price
- [ ] The signed-out landing page shows a hero, the newest published courses and a "See all" link to the catalog
- [x] End-to-end and DB test builders create a published course with ready-video lessons in one call
- [ ] A Playwright spec covers the catalog and landing page signed out

## Steps

1. Add test builders for a published course with ready-video lessons
2. List all published courses newest first on the catalog page
3. Show the hero and the newest courses on the landing page

## Decisions

- Landing page hero: heading "Learn at your own pace", text "Video courses you can start today and pick up wherever you left off."
- The hero carries no image; the newest courses' thumbnails below it are the visual focus.
