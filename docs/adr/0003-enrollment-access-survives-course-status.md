# Enrollment access survives every course status

A learner who holds an enrollment keeps full access to the course whether it is published, back in draft, or archived; the course status only decides whether the course is in the catalog and open to new enrollments. We decided this because learners pay for access, and an author unpublishing a course, even briefly to rework it, must not take that access away, just as archiving already does not.

## Considered Options

- **Access follows the catalog**: learners lose access while a course is a draft. This matches the old reading of "no learner can see a draft", but lets an author revoke paid access by unpublishing.
- **Access survives archiving only**: consistent with ADR-0002 for archived courses, but makes a temporary draft harsher than a permanent withdrawal.

## Consequences

- Access checks for the player, video URLs and reviews ask only whether an enrollment exists, never what the course status is.
- An enrolled learner can see a draft course in the state its author is currently editing, including lessons without a ready video, which the player hides.
