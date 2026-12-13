# 07: Replacing a video

**What to build:** An author replaces a lesson's video from its row, for example to fix a bad recording, without recreating the lesson. A lesson that has no video yet gets one through the same control.

**Blocked by:** 02: Creating lessons and chapters, 03: Deleting chapters and courses (test setup)

**Status:** resolved

- [x] Replacing a video keeps the lesson's title and position and updates its duration
- [x] The old video is soft-deleted and its deletion enqueued
- [x] A failed upload leaves the old video in place and shows an error
- [x] The control reads "Upload video" on a lesson without a video
- [x] A file that is not a video is refused
- [x] DB tests cover attaching, replacing and the refusals

## Steps

1. Replace a lesson's video on the server
2. Add "Replace video" to the lesson row
