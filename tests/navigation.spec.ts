import { test, expect } from '@playwright/test'

test.describe('Navigation & Layout', () => {
  test('should load homepage and have no console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))
    page.on('console', (msg) => {
      // Ignore 404s for analytics or favicon in dev mode
      if (msg.type() === 'error' && !msg.text().includes('favicon') && !msg.text().includes('_vercel')) {
        console.log('CONSOLE ERROR CAUGHT:', msg.text())
        errors.push(msg.text())
      }
    })

    await page.goto('/')
    await expect(page).toHaveTitle(/Анна Лебедева/)
    
    expect(errors.length).toBe(0)
  })

  test('should navigate to privacy and consent pages', async ({ page }) => {
    await page.goto('/')
    
    const privacyLink = page.getByRole('link', { name: 'Политика конфиденциальности' })
    await expect(privacyLink).toBeVisible()
    await privacyLink.click()
    
    await expect(page).toHaveURL(/.*\/privacy/)
    await expect(page.getByRole('heading', { name: 'Политика обработки персональных данных' })).toBeVisible()

    await page.goto('/')
    const consentLink = page.getByRole('link', { name: 'Согласие на обработку данных' })
    await consentLink.click()
    
    await expect(page).toHaveURL(/.*\/consent/)
    await expect(page.getByRole('heading', { name: 'Согласие на обработку персональных данных' })).toBeVisible()
  })

  test('should not have horizontal scroll', async ({ page }) => {
    await page.goto('/')
    
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth)
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth)
  })

  test('should have visible focus states for keyboard navigation', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab') // Ссылка "Перейти к основному контенту"
    
    const skipLink = page.getByRole('link', { name: 'Перейти к основному контенту' })
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toBeVisible() // Should become visible on focus
  })
})
