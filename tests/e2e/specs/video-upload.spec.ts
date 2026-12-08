import { readFileSync } from 'node:fs'
import type { Locator } from '@playwright/test'
import {
  insertAsset,
  insertChapter,
  insertCourse,
  insertLesson,
  insertUser,
} from '@/test/factories'
import { e2eUserId, e2eUsers } from '../e2e-users'
import { expect, test } from '../fixtures'

test.use({ storageState: e2eUsers.author.session })

const clip = readFileSync('tests/e2e/files/clip-3s.webm')

async function pickVideos(trigger: Locator, names: string[]): Promise<void> {
  const fileChooser = trigger.page().waitForEvent('filechooser')
  await trigger.click()
  await (await fileChooser).setFiles(
    names.map((name) => ({ name, mimeType: 'video/webm', buffer: clip })),
  )
}

test('multi-file upload', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })

  await page.goto(`/editcourse/${course.id}`)

  const selectVideos = page.getByRole('button', { name: 'Select Videos' })
  await pickVideos(selectVideos, ['Intro.webm', 'Setup.webm'])

  await page.getByRole('button', { name: 'Upload', exact: true }).click()

  await expect(page.getByText('2 videos uploaded')).toBeVisible()

  await page.reload()
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "Lessons"
    - button "Reorder Intro"
    - text: Intro
    - paragraph: 3 sec
    - button "Reorder Setup"
    - text: Setup
    - paragraph: 3 sec
    - heading "Chapters"
  `)
})

test('remove before upload', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })

  await page.goto(`/editcourse/${course.id}`)

  const selectVideos = page.getByRole('button', { name: 'Select Videos' })
  await pickVideos(selectVideos, ['Intro.webm', 'Setup.webm', 'Outro.webm'])

  await page.getByRole('button', { name: 'Remove Setup.webm' }).click()
  await expect(page.getByText('Setup.webm')).toHaveCount(0)
  await page.getByRole('button', { name: 'Upload', exact: true }).click()

  await expect(page.getByText('2 videos uploaded')).toBeVisible()

  await page.reload()
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "Lessons"
    - button "Reorder Intro"
    - button "Reorder Outro"
    - heading "Chapters"
  `)

  await expect(page.getByRole('button', { name: 'Reorder Setup' })).toHaveCount(0)
})

test('chapter upload', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  await insertChapter(database, { courseId: course.id, title: 'Basics' })

  await page.goto(`/editcourse/${course.id}`)

  await page.getByRole('button', { name: 'Edit chapter' }).click()
  const chapterSelectVideos = page.getByRole('button', { name: 'Select Videos' }).last()
  await pickVideos(chapterSelectVideos, ['Variables.webm', 'Loops.webm'])

  await page.getByRole('button', { name: 'Upload', exact: true }).click()

  await expect(page.getByText('2 videos uploaded')).toBeVisible()

  await page.reload()
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "Lessons"
    - heading "Chapters"
    - button "Reorder Basics"
    - button "Reorder Variables"
    - button "Reorder Loops"
    - button "Add chapter"
  `)
})

test('non-video files ignored', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })

  await page.goto(`/editcourse/${course.id}`)

  const dataTransfer = await page.evaluateHandle(
    (bytes) => {
      const transfer = new DataTransfer()
      transfer.items.add(new File([new Uint8Array(bytes)], 'Intro.webm', { type: 'video/webm' }))
      transfer.items.add(new File(['notes'], 'notes.txt', { type: 'text/plain' }))
      transfer.items.add(new File(['image'], 'cover.png', { type: 'image/png' }))

      return transfer
    },
    [...clip],
  )

  await page.getByText('Drop your videos here').dispatchEvent('drop', { dataTransfer })

  await expect(page.getByText('Intro.webm')).toBeVisible()
  await expect(page.getByText(/notes\.txt|cover\.png/)).toHaveCount(0)
  await page.getByRole('button', { name: 'Upload', exact: true }).click()

  await expect(page.getByText('1 video uploaded')).toBeVisible()

  await page.reload()
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "Lessons"
    - button "Reorder Intro"
    - heading "Chapters"
  `)
})

test('replace video', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  const video = await insertAsset(database, { ownerId: authorId, status: 'ready' })
  await insertLesson(database, {
    courseId: course.id,
    title: 'Intro',
    videoAssetId: video.id,
    durationSec: 120,
  })

  await page.goto(`/editcourse/${course.id}`)
  await expect(page.getByText('2 min')).toBeVisible()

  const replaceIntroVideo = page.getByRole('button', { name: 'Replace video of Intro' })
  await pickVideos(replaceIntroVideo, ['Welcome.webm'])

  await expect(page.getByText('Video replaced')).toBeVisible()

  await page.reload()
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "Lessons"
    - button "Reorder Intro"
    - text: Intro
    - paragraph: 3 sec
    - button "Replace video of Intro"
    - heading "Chapters"
  `)

  await expect(page.getByRole('button', { name: 'Reorder Welcome' })).toHaveCount(0)
})
