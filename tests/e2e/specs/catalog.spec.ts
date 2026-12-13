import { insertAsset, insertCourse, insertPublishedCourse, insertUser } from '@/test/factories'
import { e2eUsers } from '../e2e-users'
import { expect, test } from '../fixtures'

test('published courses newest first', async ({ page, database }) => {
  await insertPublishedCourse(database, {
    title: 'Go Basics',
    publishedAt: new Date('2026-02-01'),
  })

  await insertPublishedCourse(database, {
    title: 'Rust Basics',
    publishedAt: new Date('2026-03-01'),
  })

  await insertPublishedCourse(database, {
    title: 'Zig Basics',
    publishedAt: new Date('2026-01-01'),
  })

  await insertCourse(database, {
    title: 'Returned Draft',
    publishedAt: new Date('2026-04-01'),
  })

  await insertCourse(database, {
    title: 'Archived Course',
    status: 'archived',
    publishedAt: new Date('2026-05-01'),
  })

  await page.goto('/courses')

  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'Rust Basics',
    'Go Basics',
    'Zig Basics',
  ])
})

test('course card', async ({ page, database }) => {
  const authorId = await insertUser(database, undefined, {
    firstName: 'Ada',
    lastName: 'Lovelace',
  })

  const thumbnail = await insertAsset(database, {
    ownerId: authorId,
    kind: 'image',
    status: 'ready',
    objectName: 'rust-thumbnail.jpg',
  })

  await insertPublishedCourse(database, {
    authorId,
    title: 'Rust Basics',
    subtitle: 'Ownership and borrowing',
    thumbnailAssetId: thumbnail.id,
    price: '49.00',
    rating: '4.60',
    ratingCount: 12,
    lessons: [{ durationSec: 600 }, { durationSec: 900 }],
  })

  await page.goto('/courses')

  const card = page.getByRole('article').filter({ hasText: 'Rust Basics' })
  await expect(card.getByText('Ownership and borrowing')).toBeVisible()
  await expect(card.getByText('Ada Lovelace')).toBeVisible()
  await expect(card.getByText('4.6 (12)')).toBeVisible()
  await expect(card.getByText('25 min')).toBeVisible()
  await expect(card.getByText('$49.00')).toBeVisible()
  await expect(card.getByRole('img', { name: 'Course thumbnail' })).toHaveAttribute(
    'src',
    /rust-thumbnail\.jpg/,
  )
})

test('empty catalog', async ({ page }) => {
  await page.goto('/courses')

  await expect(page.getByText('No courses have been published yet.')).toBeVisible()
})

test.describe('signed in', () => {
  test.use({ storageState: e2eUsers.other.session })

  test('published courses', async ({ page, database }) => {
    await insertPublishedCourse(database, { title: 'Rust Basics' })

    await page.goto('/courses')

    await expect(page.getByRole('complementary')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Rust Basics' })).toBeVisible()
  })
})
