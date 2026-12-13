# Learner experience

Status: ready-for-agent

## Problem Statement

The app only serves authors so far. A signed-in user who wants to learn has nothing to do: the catalog page and the overview are placeholders, there is no page that presents a single course, no way to enroll, no place to watch lessons and no record of how far they got. A signed-out visitor sees an empty landing page and cannot tell what the app offers. Authors, in turn, cannot see whether anyone enrolls in or likes their courses, cannot describe what a course is about with tags, and cannot offer a lesson as a preview.

## Solution

Learners get a full path from discovery to completion. The **Catalog** shows **Published** courses in curated sections (For you, Recently published, Most popular, All courses), with full-text search and a tag filter; signed-out visitors see the newest courses on the landing page and in the catalog. Every course has a public course page with its details, outline, **Preview Lessons** and **Reviews**, and a "Buy course" action that, for now, opens a confirmation dialog in place of a payment and creates an **Enrollment** on confirm. A course player lets a learner watch lessons, records **Progress** and resumes where they left off. The overview lists the learner's courses with their progress, **Bookmarked** ones on top; courses the learner no longer wants to see can be **Shelved** and reached under a separate Shelf page. Learners write and change **Reviews**. Authors gain a tag editor, a preview toggle per lesson, a "View as learner" entry into the player, and an expandable stats area per course on My Courses.

## User Stories

### Discovering courses

1. As a signed-out visitor, I want the landing page to show the newest published courses, so that I see at a glance what the app offers.
2. As a signed-out visitor, I want a "See all" link from the landing page to the catalog, so that I can browse beyond the newest courses.
3. As a signed-out visitor, I want the catalog to list all published courses newest first, so that I can browse without an account.
4. As a learner, I want a "For you" section in the catalog with courses sharing the most tags with courses I am enrolled in, so that I find courses matching my interests.
5. As a learner without any enrollment, I want the "For you" section to be absent rather than empty or random, so that the catalog does not pretend to know my interests.
6. As a learner, I want "For you" to leave out courses I am already enrolled in and courses I authored, so that its suggestions are all new to me.
7. As a learner, I want a "Recently published" section with the newest courses, so that I notice new material.
8. As a learner, I want a "Most popular" section with the best-rated courses, so that I find courses other learners valued.
9. As a learner, I want "Most popular" to weigh how many reviews a course has, so that one five-star review does not outrank dozens of very good ones.
10. As a learner, I want an "All courses" section listing every published course newest first, so that nothing in the catalog is hidden from me.
11. As a learner, I want courses I am enrolled in to stay listed in the catalog with an "Enrolled" badge and an "Open" action, so that I am not offered something I already have.
12. As an author, I want my own published courses to show "Edit" instead of "Buy course" in the catalog, so that I go straight to the editor.
13. As a visitor or learner, I want to search the catalog by words from the title, subtitle and description, so that I find courses on a subject.
14. As a visitor or learner, I want search to understand quoted phrases, excluded words and "or", so that I can narrow or widen a search.
15. As a visitor or learner, I want search results ordered by relevance, with title matches ranking highest, so that the best matches come first.
16. As a visitor or learner, I want to filter the catalog by clicking a tag, so that I see only courses about that subject.
17. As a visitor or learner, I want search and tag filter to combine, so that I can search within a subject.
18. As a visitor or learner, I want the curated sections to step aside while a search or filter is active, so that the results are all I see.
19. As a visitor or learner, I want search and filter kept in the URL, so that I can share, bookmark in my browser or go back to a result list.
20. As a visitor or learner, I want each course card to show thumbnail, title, subtitle, author, rating, duration and price, so that I can compare courses.

### Course page

21. As a visitor or learner, I want a public page per course with its title, subtitle, description, thumbnail, author, price, duration, tags and rating, so that I can decide whether to enroll.
22. As a visitor or learner, I want to see the course outline with lesson titles and durations, so that I know what the course covers.
23. As a visitor or learner, I want to watch preview lessons from the course page without signing in, so that I can judge the teaching before paying.
24. As a visitor or learner, I want to see the average rating and how ratings spread across one to five stars, so that I judge the course's reception.
25. As a visitor or learner, I want to read the newest reviews with comments and load more on request, so that I learn what other learners think.
26. As a reviewer, I want only my first name shown next to my review, so that my identity stays modest.
27. As a signed-out visitor, I want "Sign in to buy" on a course page, so that I know an account is needed to enroll.
28. As an enrolled learner, I want the course page to show "Go to course" instead of a buy action, so that I continue learning from there.
29. As an author, I want my own course page to show "Edit", so that I can change it from there.

### Enrolling

30. As a learner, I want "Buy course" to open a dialog naming the course and its price, so that I confirm what I am buying.
31. As a learner, I want the dialog to say that payment is simulated for now, so that I am not misled about being charged.
32. As a learner, I want confirming to grant me access immediately, so that I can start learning.
33. As a learner, I want a success message and the action to turn into "Go to course" after confirming, so that I see the purchase worked without being taken elsewhere.
34. As a learner, I want a free course to offer "Enroll for free" with the same dialog, so that free courses follow the same path.
35. As a learner, I want a repeated confirmation from a double click or another tab to succeed without a second enrollment, so that nothing breaks or doubles.
36. As an author, I want to be unable to enroll in my own course, so that my own courses never count as enrollments.
37. As an author, I want each enrollment to keep the price it was made at, so that later price changes do not rewrite what learners paid.

### Overview

38. As a learner, I want my overview to list every course I am enrolled in and have not shelved, so that I see all my learning in one place.
39. As a learner, I want each overview card to show my progress as a bar and a percentage, so that I know how far I am.
40. As a learner, I want a "Resume" button on each card that opens the lesson I last watched at the point I stopped, so that I continue without searching.
41. As a learner, I want the courses I worked on most recently first, so that my current course is the easiest to reach.
42. As a learner, I want courses I never started ordered by when I enrolled, so that new enrollments do not sink to the bottom.
43. As a learner, I want to bookmark an enrolled course, so that it shows in a Bookmarked section above my other courses.
44. As a learner, I want bookmarked courses shown only in the Bookmarked section, so that no course appears twice.
45. As a learner, I want to remove a bookmark, so that the course returns to my other courses.
46. As a learner with no enrollments, I want an empty overview to point me to the catalog, so that I know how to start.
47. As a signed-in user, I want the home page to show my overview, so that I land where my learning is.

### Shelf

48. As a learner, I want to shelve a course from my overview, so that courses I am done with or paused stop cluttering it.
49. As a learner, I want shelving a bookmarked course to drop its bookmark, so that a course is never both bookmarked and shelved.
50. As a learner, I want a Shelf page in the sidebar listing my shelved courses with their progress, so that I can still reach them.
51. As a learner, I want shelved courses to stay fully playable, so that shelving never costs me access.
52. As a learner, I want to unshelve a course, so that it returns to my overview without a bookmark.

### Course player

53. As a learner, I want a player page showing the course outline beside the current lesson's video, so that I can move through the course.
54. As a learner, I want the outline to show which lessons I completed, so that I see what is left.
55. As a learner, I want a lesson to count as completed once I have watched 90% of it, so that skipping credits does not hold me back.
56. As a learner, I want to mark a lesson complete or incomplete myself, so that I can correct my progress.
57. As a learner, I want my position in a lesson saved while I watch, when I pause and when I leave, so that resuming starts where I stopped.
58. As a learner, I want opening a course without a lesson to take me to the lesson I should resume, or the first lesson I have not completed, so that I continue at the right place.
59. As a learner, I want lessons without a ready video left out of the player and of my progress, so that unfinished material does not block me.
60. As a learner, I want my progress to be the share of the course's lessons with a ready video that I completed, so that it reflects the course as it is now.
61. As a learner, I want to keep access to a course after its author returns it to draft or archives it, so that what I paid for stays mine.
62. As a signed-in user who is not enrolled, I want a player link to take me to the course page, so that I can enroll instead of seeing an error.
63. As an author, I want a "View as learner" item in the course editor's menu that opens my course in the player, so that I check how learners see it.
64. As an author viewing my course as a learner, I want no progress recorded and no rating offered, so that my own viewing does not distort anything.

### Reviews

65. As an enrolled learner, I want to rate a course from one to five stars, so that I share how good it was.
66. As an enrolled learner, I want to add an optional comment to my rating, so that I can explain it.
67. As an enrolled learner, I want to change my review later, so that it reflects my final opinion.
68. As an enrolled learner, I want to write my review from the course page and from a "Rate this course" action in the player, so that I can rate wherever I am.
69. As an enrolled learner, I want to be asked once for a review when I reach 100% progress, if I have not written one, so that I am reminded at the natural moment.
70. As a learner, I want the course's rating and review count to update as soon as I submit, so that the course reflects my review.
71. As an author, I want to be unable to review my own course, so that ratings stay honest.
72. As a signed-in user who is not enrolled, I want no review action offered, so that only learners rate.

### Authoring additions

73. As an author, I want to give my course up to ten tags in the details section, so that learners find it by subject and it shows up in "For you".
74. As an author, I want existing tags suggested while I type, so that courses share tags rather than near-duplicates.
75. As an author, I want tags matched regardless of case, so that "React" and "react" are the same tag.
76. As an author, I want tags saved as soon as I change them, like the other details, so that I never press save.
77. As an author, I want to mark a lesson with a ready video as a preview lesson, so that visitors can watch it before enrolling.
78. As an author, I want the preview toggle unavailable on lessons without a ready video, so that I cannot offer a preview that cannot play.
79. As an author, I want an expandable stats area on each course in My Courses, collapsed by default, so that the list stays compact until I want the numbers.
80. As an author, I want the stats to show enrollments, revenue at list price, rating with review count, and average learner progress, so that I see how each course does.
81. As an author, I want revenue labelled as being at list price, so that I do not mistake the sum of enrollment prices for money received.

### Navigation

82. As a learner, I want the sidebar to show Overview with Shelf beneath it, and Courses with My Courses beneath it, so that learning and authoring each have their place.

## Implementation Decisions

### Domain rules

- The domain term for buying is enroll; "Buy course" and "Enroll for free" appear only in UI copy. Enrolling creates an **Enrollment** whose price snapshot is the course's price at that moment, and creates no payment record (ADR-0002).
- An **Enrollment** grants access whatever the course's status (ADR-0003). Access checks ask only whether an enrollment exists, or whether the user is the course's author, never what the course status is.
- Enrolling requires a **Published** course and a user who is not its **Author**. Enrolling twice returns the existing enrollment, relying on the unique index on learner and course.
- **Bookmark** and **Shelved** are marks on an enrollment. Shelving clears the bookmark; bookmarking a shelved enrollment is refused; unshelving leaves the enrollment unbookmarked.
- A **Review** requires an enrollment and a user who is not the author. Saving a review inserts or updates the learner's single review and recalculates the course's rating aggregate and review count in the same transaction.
- **Progress** is completed lessons over lessons with a ready video, counted per course. A lesson is completed when watched to at least 90% of its duration, or when the learner marks it so; marking incomplete clears the completion.
- The resume lesson is the lesson with the learner's most recently updated progress, at its saved position; without any progress it is the first lesson in **Outline** order that has a ready video and is not completed.
- A course's last activity for a learner is the latest update of their lesson progress in it, falling back to the enrollment's creation time.
- **Preview Lessons** can be marked only on lessons with a ready video, with no limit on their number.
- A course has at most ten **Tags**, each one to thirty characters after trimming. Tags are matched by their normalized (trimmed, lowercased) form; the first spelling used becomes the tag's display text. Tags no course uses any longer are kept.

### Schema changes

- Enrollments gain two nullable timestamps: when the course was bookmarked and when it was shelved.
- Courses gain a stored generated full-text search vector over title (weight A), subtitle (weight B) and description (weight C) with the `english` configuration, and a GIN index on it.
- Existing tables cover the rest: reviews, lesson progress, tags and course tags, the lesson preview flag and the course rating aggregate. No new tables.

### Catalog queries

- Recently published: the newest eight published courses by publish time.
- Most popular: published courses with at least one review, ordered by a Bayesian weighted rating `(v / (v + m)) * R + (m / (v + m)) * C`, where `v` is the course's review count, `R` its average rating, `m` is 5 and `C` is the average rating over all reviewed published courses; limit eight.
- For you: published courses sharing at least one tag with any course the learner is enrolled in (shelved ones included), excluding courses the learner is enrolled in or authored, ordered by the number of shared tags, then rating, then publish time; limit eight. The section is hidden when the query returns nothing.
- All courses: every published course, newest first.
- Search parses the query with `websearch_to_tsquery('english', …)`, orders by `ts_rank` with newest first on ties, and combines with a single tag filter by AND. Search text and tag live in the catalog route's URL search params; while either is set, only the filtered list renders.
- Each catalog card carries, for a signed-in user, whether they are enrolled and whether they are the author.

### Server functions

- New public functions (no sign-in needed): the catalog sections, catalog search, the public course page data with outline and preview flags, the paginated reviews of a course with the star breakdown, and a video URL for a preview lesson of a published course.
- New learner functions: enroll, bookmark and unbookmark, shelve and unshelve, the overview (bookmarked and other unshelved enrollments with progress and resume target), the shelf, the player data for a course, a video URL for a lesson of a course the learner may access, saving a lesson's watched position, marking a lesson complete or incomplete, and saving a review.
- New author functions: setting a course's tags, suggesting existing tags by prefix, setting a lesson's preview flag, and the stats per authored course.
- Each function validates its input with zod through the existing validation helper and authorizes through access helpers alongside the existing editable-course check: one for "may watch this course" (enrolled or author) and one for "may enroll in or review this course" (not the author).
- Video URLs are presigned download URLs valid for one hour, fetched when a lesson opens.
- Progress writes are ignored for the author viewing their own course; the player data tells the client it is in author view, which hides rating and completion controls.

### Routes and UI

- New routes: the public course page under the catalog route by course id; the player by course id and lesson id, where the course-only route redirects to the resume lesson; and the Shelf page. The player redirects anyone who may not watch the course to the course page.
- The home route shows the overview when signed in and the landing page when signed out; the landing page holds a short hero and the newest published courses with a link to the catalog.
- The sidebar shows Overview with Shelf nested beneath it, Courses with My Courses nested beneath it, and About.
- Buying and enrolling for free open a confirmation dialog built on the existing confirm dialog, naming course and price and stating that payment is simulated. Confirming enrolls, closes the dialog, shows a success toast and switches the action to "Go to course" without navigating.
- The review dialog has a one-to-five star input and an optional comment, prefilled with the learner's existing review. It opens from the course page and from the player header, and once automatically when progress reaches 100% and the learner has no review.
- The player saves the watched position about every ten seconds while playing, on pause and on leaving the lesson; reaching 90% completes the lesson.
- The course page shows the average rating, a five-to-one star breakdown and the newest ten reviews with the reviewer's first name, with "Show more" loading the next ten.
- Course details gain a Tags field using Chakra's tags input, auto-saved on change, with suggestions from existing tags. Lesson rows gain a preview toggle, disabled without a ready video. The course editor's overflow menu gains "View as learner".
- Each My Courses item gains a collapsible stats area, collapsed by default and expanded on click, showing enrollments, revenue at list price (sum of enrollment price snapshots), rating with review count, and average progress across enrolled learners.

### Seed data

- The seed adds tags to every seeded course, extra learner users with enrollments (some bookmarked, some shelved), lesson progress at varied levels, and reviews spread so that each catalog section has content and the rating aggregates match the reviews.

## Testing Decisions

- A good test drives the feature from the outside, the way a user or caller does, and asserts on what they can observe: rendered pages and data returned or stored. It does not assert on internal calls, query shapes or component structure, so the code underneath can change without breaking it.
- The primary seam is Playwright end-to-end through the real app, using the existing fixtures that empty the database before each test and the `author` and `other` Clerk sessions, where `other` acts as the learner. One spec per learner flow: enrolling from the course page, overview with bookmark and shelf, the player with progress and resume, reviews, catalog sections with search and tag filter, preview lessons, tags and preview toggle in the editor, and the stats area. Prior art: the existing specs for course details, lifecycle, my courses, outline, shell and access, and video upload.
- The second seam is the database helpers that take a transaction, tested with Vitest against Testcontainers Postgres inside a rolled-back transaction using the existing factories. It is used only where the logic is query-heavy and end-to-end tests would be slow or coarse: For you and Most popular ranking, full-text search ordering, progress and resume calculation, rating aggregate recalculation, enrolling twice and the author check, the shelve and bookmark rules, and author stats. Prior art: the existing course, chapter, lesson, thumbnail and video helper DB tests. The factories gain helpers for reviews, lesson progress and tags as tests need them.
- The third seam is pure functions with unit tests, for logic that needs no database, such as the completion threshold. Prior art: the outline and readiness helper tests.
- Server functions stay thin wrappers around helpers and are not tested directly; React components get no component tests, as end-to-end covers them.
- Tests are written test-first, one behavior at a time, and kept to what is feasible and reasonable rather than exhaustive.

## Out of Scope

- Real payments, payment records, refunds and receipts; the purchase dialog only simulates payment.
- A wishlist for courses the learner is not enrolled in.
- Completion certificates.
- Learner notes and questions and answers per lesson.
- Revoking an enrollment, and any refund-driven loss of access.
- Moderation of review comments, and authors replying to reviews.
- Cleaning up tags no course uses any longer.
- Filtering by more than one tag at a time, and filters by price, duration or rating.
- A separate analytics page for authors, and revenue from actual payments.

## Further Notes

- ADR-0002 (an enrollment is an access grant) and ADR-0003 (enrollment access survives every course status) govern enrolling and every access check in this feature.
- The earlier authoring decision that learners see only lessons with a ready video applies to the player and to progress.
- `GLOSSARY.md` defines the learning vocabulary used here: Learner, Catalog, Tag, Preview Lesson, Progress, Bookmark, Shelved and Review.
