import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
import { insertCourse, insertUser } from '@/test/factories'
import { e2eUserId, e2eUsers } from '../e2e-users'
import { expect, test } from '../fixtures'

test.use({ storageState: e2eUsers.author.session })

const clip = readFileSync('tests/e2e/files/clip-3s.webm')

async function pickVideos(page: Page, names: string[]): Promise<void> {
  const fileChooser = page.waitForEvent('filechooser')
  await page.getByRole('button', { name: 'Select Videos' }).click()
  await (await fileChooser).setFiles(
    names.map((name) => ({ name, mimeType: 'video/webm', buffer: clip })),
  )
}

test('multi-file upload', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })

  await page.goto(`/editcourse/${course.id}`)

  await pickVideos(page, ['Intro.webm', 'Setup.webm'])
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

  await pickVideos(page, ['Intro.webm', 'Setup.webm', 'Outro.webm'])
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
