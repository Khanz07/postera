import { test, expect } from '@playwright/test'

test('happy path: fill form, generate prompt, copy', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /postera/i })).toBeVisible()

  await page.getByLabel(/event name/i).fill('School Open Day')
  await page.getByLabel(/event date/i).fill('2025-06-15')
  await page.getByLabel(/event time/i).fill('09:00')
  await page.getByLabel(/event description/i).fill('Join us for a tour and activities.')

  await page.getByRole('button', { name: /generate poster prompt/i }).click()

  await expect(page.getByRole('button', { name: /generating/i })).toBeVisible().catch(() => {})
  await expect(page.getByRole('heading', { name: /result/i })).toBeVisible({ timeout: 10000 })

  const textarea = page.getByRole('textbox', { name: /generated prompt/i })
  await expect(textarea).toContainText('School Open Day')
  await expect(textarea).toContainText('2025-06-15')
  await expect(textarea).toContainText('09:00')

  await page.getByRole('button', { name: /copy prompt/i }).click()
  await expect(page.getByRole('button', { name: /copied/i })).toBeVisible({ timeout: 2000 })
})
