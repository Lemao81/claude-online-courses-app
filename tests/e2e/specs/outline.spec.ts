import { insertChapter, insertCourse, insertLesson, insertUser } from '@/test/factories'
import { e2eUserId, e2eUsers } from '../e2e-users'
import { expect, test } from '../fixtures'

test.use({ storageState: e2eUsers.author.session })

test('add to both zones', async ({ page, database }) => {
  const authorId = await insertUser(database, e2eUserId('author'))
  const course = await insertCourse(database, { authorId })

  await page.goto(`/editcourse/${course.id}`)

  await page.getByRole('button', { name: 'Add chapter' }).click()
  await expect(page.getByRole('button', { name: 'Close chapter editor' })).toBeVisible()
  await page.getByRole('textbox', { name: 'Title', exact: true }).last().fill('Basics')
  await expect(page.getByRole('button', { name: 'Reorder Basics' })).toBeVisible()

  await page.getByRole('button', { name: 'Add lesson' }).last().click()
  await page.getByRole('textbox', { name: 'editable input' }).fill('Variables')
  await page.getByRole('textbox', { name: 'editable input' }).press('Enter')
  await expect(page.getByRole('button', { name: 'Reorder Variables' })).toBeVisible()

  await page.getByRole('button', { name: 'Close chapter editor' }).click()
  await page.getByRole('button', { name: 'Add lesson' }).click()
  await page.getByRole('textbox', { name: 'editable input' }).fill('Intro')
  await page.getByRole('textbox', { name: 'editable input' }).press('Enter')
  await expect(page.getByRole('button', { name: 'Reorder Intro' })).toBeVisible()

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

  await page.getByLabel('edit', { exact: true }).filter({ hasText: 'Intro' }).click()
  await page.getByRole('textbox', { name: 'editable input' }).fill('Welcome')
  await page.getByRole('textbox', { name: 'editable input' }).press('Enter')
  await expect(page.getByRole('button', { name: 'Reorder Welcome' })).toBeVisible()

  await page.getByRole('button', { name: 'Edit chapter' }).click()
  await page.getByRole('textbox', { name: 'Title', exact: true }).last().fill('Fundamentals')
  await expect(page.getByRole('button', { name: 'Reorder Fundamentals' })).toBeVisible()

  await page.reload()
  await expect(page.getByRole('button', { name: 'Reorder Welcome' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reorder Fundamentals' })).toBeVisible()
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
