# 05: Course details and thumbnail

**What to build:** An author edits the title, subtitle, description and price in a Details section that saves by itself, and uploads or replaces the course's thumbnail there.

**Blocked by:** 01: Outline with course-level lessons, 03: Deleting chapters and courses (test setup)

**Status:** resolved

- [x] Title, subtitle and description save once typing stops, the price on blur
- [x] Saving shows errors only, with no success message
- [x] An empty title or subtitle is rejected, as is a price that is negative, has more than two decimals or reaches 100,000,000
- [x] The price can be changed whether the course is a draft or published
- [x] A thumbnail must be a JPEG, PNG or WebP image of at most 5 MB, checked in the browser and against the stored file
- [x] The thumbnail is shown at 16:9 without distortion, with a placeholder until one exists
- [x] The button reads "Upload thumbnail" first and "Replace" afterwards; replacing soft-deletes the old image and enqueues its deletion
- [x] DB tests cover the thumbnail upload and its replacement

## Steps

1. Add updating the course details on the server
2. Add the Details section with auto-save
3. Add the thumbnail upload on the server
4. Add the thumbnail control
