import type { Locator, Page } from '@playwright/test'
import { insertChapter, insertCourse, insertLesson, insertUser } from '@/test/factories'
import { e2eUserId, e2eUsers } from '../e2e-users'
import { expect, test } from '../fixtures'

test.use({ storageState: e2eUsers.author.session })

async function drag(page: Page, source: Locator, target: Locator): Promise<void> {
  await target.scrollIntoViewIfNeeded()
  const from = await source.boundingBox()
  const to = await target.boundingBox()
  if (!from || !to) {
    throw new Error('Drag source or target is not visible')
  }

  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
  await page.mouse.down()
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 20 })
  await page.mouse.up()
}

async function move(page: Page, lesson: string, target: string): Promise<void> {
  await page.getByRole('button', { name: `Move ${lesson} to…` }).click()
  await page.getByRole('menuitem', { name: target }).click()
}

test('add to both zones', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })

  await page.goto(`/editcourse/${course.id}`)
  const savedBasics = page.getByRole('button', { name: 'Reorder Basics' })
  const savedVariables = page.getByRole('button', { name: 'Reorder Variables' })
  const savedIntro = page.getByRole('button', { name: 'Reorder Intro' })

  await page.getByRole('button', { name: 'Add chapter' }).click()
  await expect(page.getByRole('button', { name: 'Close chapter editor' })).toBeVisible()
  await page.getByRole('textbox', { name: 'Title', exact: true }).last().fill('Basics')
  await expect(savedBasics).toBeVisible()

  await page.getByRole('button', { name: 'Add lesson' }).last().click()
  await page.getByRole('textbox', { name: 'editable input' }).fill('Variables')
  await page.getByRole('textbox', { name: 'editable input' }).press('Enter')
  await expect(savedVariables).toBeVisible()

  await page.getByRole('button', { name: 'Close chapter editor' }).click()
  await page.getByRole('button', { name: 'Add lesson' }).click()
  await page.getByRole('textbox', { name: 'editable input' }).fill('Intro')
  await page.getByRole('textbox', { name: 'editable input' }).press('Enter')
  await expect(savedIntro).toBeVisible()

  await page.reload()
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "Lessons"
    - button "Reorder Intro"
    - heading "Chapters"
    - button "Reorder Basics"
    - button "Reorder Variables"
    - button "Add chapter"
  `)
})

test('rename in place', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  await insertLesson(database, { courseId: course.id, title: 'Intro' })
  await insertChapter(database, { courseId: course.id, title: 'Basics' })

  await page.goto(`/editcourse/${course.id}`)
  const savedWelcome = page.getByRole('button', { name: 'Reorder Welcome' })
  const savedFundamentals = page.getByRole('button', { name: 'Reorder Fundamentals' })

  await page.getByLabel('edit', { exact: true }).filter({ hasText: 'Intro' }).click()
  await page.getByRole('textbox', { name: 'editable input' }).fill('Welcome')
  await page.getByRole('textbox', { name: 'editable input' }).press('Enter')
  await expect(savedWelcome).toBeVisible()

  await page.getByRole('button', { name: 'Edit chapter' }).click()
  await page.getByRole('textbox', { name: 'Title', exact: true }).last().fill('Fundamentals')
  await expect(savedFundamentals).toBeVisible()

  await page.reload()
  await expect(savedWelcome).toBeVisible()
  await expect(savedFundamentals).toBeVisible()
  await expect(page.getByRole('button', { name: /^Reorder (Intro|Basics)$/ })).toHaveCount(0)
})

test('remove lesson', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  await insertLesson(database, { courseId: course.id, title: 'Intro', position: 0 })
  await insertLesson(database, { courseId: course.id, title: 'Setup', position: 1 })

  await page.goto(`/editcourse/${course.id}`)

  await page.getByRole('button', { name: 'Remove Intro' }).click()
  const dialog = page.getByRole('alertdialog', { name: 'Remove Lesson' })
  await expect(dialog.getByText('Do you really want to remove "Intro"?')).toBeVisible()
  await dialog.getByRole('button', { name: 'Remove' }).click()
  await expect(dialog).toBeHidden()

  await page.reload()
  await expect(page.getByRole('button', { name: 'Reorder Intro' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Reorder Setup' })).toBeVisible()
})

test('remove chapter', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  await insertLesson(database, { courseId: course.id, title: 'Intro' })
  const chapter = await insertChapter(database, { courseId: course.id, title: 'Basics' })
  await insertLesson(database, { courseId: course.id, chapterId: chapter.id, title: 'Variables' })

  await page.goto(`/editcourse/${course.id}`)

  await page.getByRole('button', { name: 'Remove chapter' }).click()
  const dialog = page.getByRole('alertdialog', { name: 'Remove Chapter' })
  await expect(dialog.getByText('Do you really want to remove "Basics"?')).toBeVisible()
  await expect(
    dialog.getByText('Its lesson moves to the end of the course-level lessons.'),
  ).toBeVisible()

  await dialog.getByRole('button', { name: 'Remove' }).click()
  await expect(dialog).toBeHidden()

  await page.reload()
  await expect(page.getByRole('button', { name: 'Reorder Basics' })).toHaveCount(0)
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "Lessons"
    - button "Reorder Intro"
    - button "Reorder Variables"
    - heading "Chapters"
    - button "Add chapter"
  `)
})

test('drag course-level lessons', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  await insertLesson(database, { courseId: course.id, title: 'Intro', position: 0 })
  await insertLesson(database, { courseId: course.id, title: 'Setup', position: 1 })
  await insertLesson(database, { courseId: course.id, title: 'Recap', position: 2 })

  await page.goto(`/editcourse/${course.id}`)

  const recap = page.getByRole('button', { name: 'Reorder Recap' })
  const intro = page.getByRole('button', { name: 'Reorder Intro' })
  await drag(page, recap, intro)

  await expect(async () => {
    await page.reload()
    await expect(page.getByRole('main')).toMatchAriaSnapshot(`
      - button "Reorder Recap"
      - button "Reorder Intro"
      - button "Reorder Setup"
    `)
  }).toPass()
})

test('drag chapters', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  await insertChapter(database, { courseId: course.id, title: 'Basics', position: 0 })
  await insertChapter(database, { courseId: course.id, title: 'Advanced', position: 1 })

  await page.goto(`/editcourse/${course.id}`)

  const advanced = page.getByRole('button', { name: 'Reorder Advanced' })
  const basics = page.getByRole('button', { name: 'Reorder Basics' })
  await drag(page, advanced, basics)

  await expect(async () => {
    await page.reload()
    await expect(page.getByRole('main')).toMatchAriaSnapshot(`
      - button "Reorder Advanced"
      - button "Reorder Basics"
    `)
  }).toPass()
})

test('drag lessons in a chapter', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  const chapter = await insertChapter(database, { courseId: course.id, title: 'Basics' })
  const lesson = { courseId: course.id, chapterId: chapter.id }
  await insertLesson(database, { ...lesson, title: 'Variables', position: 0 })
  await insertLesson(database, { ...lesson, title: 'Loops', position: 1 })

  await page.goto(`/editcourse/${course.id}`)

  const loops = page.getByRole('button', { name: 'Reorder Loops' })
  const variables = page.getByRole('button', { name: 'Reorder Variables' })
  await drag(page, loops, variables)

  await expect(async () => {
    await page.reload()
    await expect(page.getByRole('main')).toMatchAriaSnapshot(`
      - button "Reorder Basics"
      - button "Reorder Loops"
      - button "Reorder Variables"
    `)
  }).toPass()
})

test('move menu', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })
  await insertLesson(database, { courseId: course.id, title: 'Intro', position: 0 })
  await insertLesson(database, { courseId: course.id, title: 'Setup', position: 1 })
  const basics = await insertChapter(database, {
    courseId: course.id,
    title: 'Basics',
    position: 0,
  })

  await insertLesson(database, { courseId: course.id, chapterId: basics.id, title: 'Variables' })
  const advanced = await insertChapter(database, {
    courseId: course.id,
    title: 'Advanced',
    position: 1,
  })

  await insertLesson(database, { courseId: course.id, chapterId: advanced.id, title: 'Loops' })

  await page.goto(`/editcourse/${course.id}`)

  await move(page, 'Intro', 'Chapter 1: Basics')
  await expect(async () => {
    await page.reload()
    await expect(page.getByRole('main')).toMatchAriaSnapshot(`
      - button "Reorder Setup"
      - button "Reorder Basics"
      - button "Reorder Variables"
      - button "Reorder Intro"
      - button "Reorder Advanced"
      - button "Reorder Loops"
    `)
  }).toPass()

  await move(page, 'Intro', 'Chapter 2: Advanced')
  await expect(async () => {
    await page.reload()
    await expect(page.getByRole('main')).toMatchAriaSnapshot(`
      - button "Reorder Setup"
      - button "Reorder Basics"
      - button "Reorder Variables"
      - button "Reorder Advanced"
      - button "Reorder Loops"
      - button "Reorder Intro"
    `)
  }).toPass()

  await move(page, 'Intro', 'Course-level lessons')
  await expect(async () => {
    await page.reload()
    await expect(page.getByRole('main')).toMatchAriaSnapshot(`
      - button "Reorder Setup"
      - button "Reorder Intro"
      - heading "Chapters"
      - button "Reorder Basics"
      - button "Reorder Variables"
      - button "Reorder Advanced"
      - button "Reorder Loops"
    `)
  }).toPass()
})
