# 03: Enrolling through the simulated buy dialog

**What to build:** A signed-in **Learner** clicks "Buy course" ("Enroll for free" when the price is 0) on the course page or a catalog card. A dialog names the course and price and says payment is simulated for now. Confirming creates an **Enrollment** with the current price as its snapshot, closes the dialog, shows a success toast and turns the action into "Go to course". The catalog marks enrolled courses with an "Enrolled" badge and an "Open" action. The seed gains learner users with enrollments.

**Blocked by:** 02: Public course page

**Status:** ready-for-agent

- [ ] Confirming creates one enrollment holding the course's current price; a free course records 0
- [ ] Enrolling again (double click, second tab) succeeds without a second enrollment
- [ ] An author cannot enroll in their own course, and only published courses accept enrollments
- [ ] After confirming, a toast appears and the action becomes "Go to course" without navigating
- [ ] Catalog cards of enrolled courses show "Enrolled" and "Open"; the author's own cards show "Edit"
- [ ] The seed adds learner users with enrollments
- [ ] DB tests cover the enroll helper: price snapshot, idempotency, author refusal, unpublished refusal
- [ ] A Playwright spec covers buying a course as the learner

## Steps

1. Add enrolling with price snapshot, idempotency and refusals
2. Add the buy dialog on the course page with toast and "Go to course"
3. Mark enrolled and own courses on catalog cards and buy from them
4. Seed learners with enrollments
