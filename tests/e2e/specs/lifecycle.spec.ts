import { insertAsset, insertCourse, insertLesson, insertUser } from '@/test/factories'
import { e2eUserId, e2eUsers } from '../e2e-users'
import { expect, test } from '../fixtures'

test.use({ storageState: e2eUsers.author.session })

test('readiness without lessons', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })

  await page.goto(`/editcourse/${course.id}`)

  await expect(page.getByRole('region', { name: 'No lessons yet' })).toMatchAriaSnapshot(`
    - heading "No lessons yet" [level=2]
    - paragraph: Add a lesson before publishing.
  `)
})

test('readiness missing a video', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  const video = await insertAsset(database, { ownerId: authorId, status: 'ready' })
  await insertLesson(database, { courseId: course.id, title: 'Intro', position: 0 })
  await insertLesson(database, {
    courseId: course.id,
    title: 'Setup',
    position: 1,
    videoAssetId: video.id,
  })

  await page.goto(`/editcourse/${course.id}`)

  await expect(page.getByRole('region', { name: '1 lesson missing a video' })).toMatchAriaSnapshot(`
    - heading "1 lesson missing a video" [level=2]
    - paragraph: Every lesson needs a ready video before publishing.
    - list:
      - listitem:
        - button "Intro"
  `)
})

test('publish blocked', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  await insertLesson(database, { courseId: course.id, title: 'Intro' })

  await page.goto(`/editcourse/${course.id}`)

  await page.getByRole('button', { name: 'Publish' }).click()

  await expect(page.getByText('The course was not published')).toBeVisible()

  await page.reload()
  await expect(page.getByText('draft', { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Publish' })).toBeVisible()
})

test('publish', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  const video = await insertAsset(database, { ownerId: authorId, status: 'ready' })
  await insertLesson(database, { courseId: course.id, title: 'Intro', videoAssetId: video.id })

  await page.goto(`/editcourse/${course.id}`)
  await expect(page.getByText('draft', { exact: true })).toBeVisible()
  const savedPublished = page.getByText('published', { exact: true })

  await page.getByRole('button', { name: 'Publish' }).click()
  await expect(savedPublished).toBeVisible()

  await page.reload()
  await expect(savedPublished).toBeVisible()
  await expect(page.getByRole('button', { name: 'Unpublish' })).toBeVisible()
})

test('unpublish', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, {
    authorId,
    status: 'published',
    publishedAt: new Date(),
  })

  const video = await insertAsset(database, { ownerId: authorId, status: 'ready' })
  await insertLesson(database, { courseId: course.id, title: 'Intro', videoAssetId: video.id })

  await page.goto(`/editcourse/${course.id}`)
  await expect(page.getByText('published', { exact: true })).toBeVisible()
  const savedDraft = page.getByText('draft', { exact: true })

  await page.getByRole('button', { name: 'Unpublish' }).click()
  await expect(savedDraft).toBeVisible()

  await page.reload()
  await expect(savedDraft).toBeVisible()
  await expect(page.getByRole('button', { name: 'Publish' })).toBeVisible()
})

test('archive', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId, title: 'Rust Basics' })
  await insertLesson(database, { courseId: course.id, title: 'Intro' })

  await page.goto(`/editcourse/${course.id}`)
  await page.getByRole('button', { name: 'More course actions' }).click()
  await page.getByRole('menuitem', { name: 'Archive course' }).click()
  const archiveDialog = page.getByRole('alertdialog', { name: 'Archive Course' })
  await expect(archiveDialog).toContainText('Do you really want to archive "Rust Basics"?')

  await archiveDialog.getByRole('button', { name: 'Archive' }).click()
  const savedArchived = page.getByText('archived', { exact: true })
  await expect(savedArchived).toBeVisible()

  await page.reload()
  await expect(savedArchived).toBeVisible()
  await expect(page.getByText('Intro')).toBeVisible()
  const main = page.getByRole('main')
  await expect(main.getByRole('textbox')).toHaveCount(0)
  await expect(main.getByRole('button')).toHaveCount(0)
})
