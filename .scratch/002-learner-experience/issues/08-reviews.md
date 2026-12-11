# 08: Reviews

**What to build:** An enrolled learner writes a **Review**, one to five stars with an optional comment, from the course page or from "Rate this course" in the player header; the dialog is prefilled when they already have one, so they can change it. Reaching 100% progress opens the dialog once if they have no review. The course page shows the average rating, a five-to-one star breakdown and the newest ten reviews with the reviewer's first name, with "Show more" loading ten more. The seed gains reviews matching the rating aggregates.

**Blocked by:** 05: Progress and resume

**Status:** ready-for-agent

- [ ] Only enrolled learners who are not the author can review; one review per learner per course, editable
- [ ] Saving a review recalculates the course rating and review count in the same transaction
- [ ] The review dialog opens from the course page and the player header, prefilled with an existing review
- [ ] Reaching 100% progress prompts once for a review when the learner has none
- [ ] The course page shows average rating, star breakdown and paginated reviews with first names
- [ ] The review action is hidden in author view and for non-enrolled users
- [ ] The seed adds reviews whose rating aggregates match
- [ ] DB tests cover saving, changing and aggregate recalculation
- [ ] A Playwright spec covers writing and changing a review

## Steps

1. Add saving a review with rating aggregate recalculation
2. Add the review dialog on the course page
3. Show the star breakdown and paginated reviews on the course page
4. Add "Rate this course" in the player and the 100% prompt
5. Seed reviews
