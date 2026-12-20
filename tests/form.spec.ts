import { test, expect } from '@playwright/test'

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should show validation errors on empty submit', async ({ page }) => {
    await page.getByRole('button', { name: 'Отправить сообщение' }).click()
    
    await expect(page.getByText('Пожалуйста, подскажите ваше имя')).toBeVisible()
    await expect(page.getByText('Как вам удобнее получить ответ?')).toBeVisible()
    await expect(page.getByText('Пожалуйста, введите ваши контактные данные')).toBeVisible()
    await expect(page.getByText('Укажите предпочтительный формат встреч')).toBeVisible()
    await expect(page.getByText('Напишите примерное удобное для вас время')).toBeVisible()
    await expect(page.getByText('Без вашего согласия я не смогу обработать заявку')).toBeVisible()
  })

  test('should show error on invalid contact data (min length)', async ({ page }) => {
    await page.getByLabel('Куда мне написать?').fill('a')
    await page.getByRole('button', { name: 'Отправить сообщение' }).click()
    await expect(page.getByText('Пожалуйста, введите ваши контактные данные')).toBeVisible()
  })

  test('should submit successfully with valid data', async ({ page }) => {
    await page.getByLabel('Как к вам обращаться?').fill('Тест Имя')
    await page.getByLabel('Где вам удобнее общаться?').selectOption('email')
    await page.getByLabel('Куда мне написать?').fill('test@example.com')
    await page.getByLabel('Какой формат встреч подходит?').selectOption('online')
    await page.getByLabel('Какое время обычно удобно?').fill('Вечер пятницы')
    await page.getByLabel('Пара слов о вашей ситуации (по желанию)').fill('Без комментариев')
    await page.getByLabel(/Я соглашаюсь с/).check()

    const submitBtn = page.locator('button[type="submit"]')
    await submitBtn.click()

    // Loading state & block duplicate submit
    await expect(submitBtn).toBeDisabled()
    await expect(submitBtn).toHaveText('Отправляю...')

    // Wait for success
    await expect(page.getByRole('heading', { name: 'Спасибо за доверие!' })).toBeVisible({ timeout: 5000 })
    await expect(page.getByText(/Я получила ваше сообщение и свяжусь с вами/)).toBeVisible()
  })

  test('should show error state based on mock condition', async ({ page }) => {
    // We configured mock submit to throw if name is "error"
    await page.getByLabel('Как к вам обращаться?').fill('error')
    await page.getByLabel('Где вам удобнее общаться?').selectOption('telegram')
    await page.getByLabel('Куда мне написать?').fill('@error_test')
    await page.getByLabel('Какой формат встреч подходит?').selectOption('online')
    await page.getByLabel('Какое время обычно удобно?').fill('Завтра')
    await page.getByLabel(/Я соглашаюсь с/).check()

    await page.getByRole('button', { name: 'Отправить сообщение' }).click()

    await expect(page.getByText('Что-то пошло не так: Имитация ошибки отправки')).toBeVisible({ timeout: 5000 })
  })
})
