# Learner experience — Plan

Spec: [spec.md](spec.md)

## [01 Public catalog of all courses](issues/01-public-catalog.md)

- [ ] 1.1 Add test builders for a published course with ready-video lessons
- [ ] 1.2 List all published courses newest first on the catalog page
- [ ] 1.3 Show the hero and the newest courses on the landing page

## [02 Public course page](issues/02-course-page.md)

- [ ] 2.1 Show the public course page with details and outline, linked from the cards
- [ ] 2.2 Show the course page actions for signed-out visitors and the author

## [03 Enrolling through the simulated buy dialog](issues/03-enroll.md)

- [ ] 3.1 Add enrolling with price snapshot, idempotency and refusals
- [ ] 3.2 Add the buy dialog on the course page with toast and "Go to course"
- [ ] 3.3 Mark enrolled and own courses on catalog cards and buy from them
- [ ] 3.4 Seed learners with enrollments

## [04 Course player with access rules](issues/04-player.md)

- [ ] 4.1 Add the may-watch access check and the lesson video URL
- [ ] 4.2 Add the player page with outline and video, redirecting users who may not watch
- [ ] 4.3 Add "View as learner" to the course editor's menu

## [05 Progress and resume](issues/05-progress.md)

- [ ] 5.1 Add saving the watched position, 90% completion, the progress share and the resume lesson
- [ ] 5.2 Save the watched position and complete lessons from the player
- [ ] 5.3 Add the manual completion toggle and completed marks in the outline
- [ ] 5.4 Redirect a course without a lesson to the resume lesson
- [ ] 5.5 Seed lesson progress

## [06 Learner overview](issues/06-overview.md)

- [ ] 6.1 Add the overview query with progress and last-activity order
- [ ] 6.2 Show the overview with progress cards, Resume and the empty state

## [07 Bookmarks and the Shelf](issues/07-bookmarks-and-shelf.md)

- [ ] 7.1 Add the bookmark and shelve marks with their rules
- [ ] 7.2 Show the Bookmarked section and the bookmark actions
- [ ] 7.3 Add shelving and the Shelf page with its sidebar item
- [ ] 7.4 Seed bookmarked and shelved enrollments

## [08 Reviews](issues/08-reviews.md)

- [ ] 8.1 Add saving a review with rating aggregate recalculation
- [ ] 8.2 Add the review dialog on the course page
- [ ] 8.3 Show the star breakdown and paginated reviews on the course page
- [ ] 8.4 Add "Rate this course" in the player and the 100% prompt
- [ ] 8.5 Seed reviews

## [09 Recently published and Most popular sections](issues/09-recent-and-popular.md)

- [ ] 9.1 Add the Recently published and Most popular queries
- [ ] 9.2 Show the sections in the signed-in catalog

## [10 Tags](issues/10-tags.md)

- [ ] 10.1 Add setting tags with normalization, limits and suggestions
- [ ] 10.2 Add the Tags field to the course details
- [ ] 10.3 Show tags on the course page and cards, and seed tags

## [11 For you section](issues/11-for-you.md)

- [ ] 11.1 Add the For you ranking
- [ ] 11.2 Show the For you section in the catalog

## [12 Full-text search and tag filter](issues/12-search.md)

- [ ] 12.1 Add the full-text search vector and the search query
- [ ] 12.2 Add the search box and tag filter to the catalog

## [13 Preview lessons](issues/13-preview-lessons.md)

- [ ] 13.1 Add the preview toggle on lesson rows
- [ ] 13.2 Add preview playback on the course page

## [14 Author stats on My Courses](issues/14-author-stats.md)

- [ ] 14.1 Add the author stats query
- [ ] 14.2 Show the collapsible stats area on My Courses

## Open decisions (ask the user before starting)

- 01 Public catalog of all courses: the landing page hero's wording, and whether it carries an image.
- 07 Bookmarks and the Shelf: whether bookmark and shelve live as icon buttons on each overview card or in a per-card overflow menu.
