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
