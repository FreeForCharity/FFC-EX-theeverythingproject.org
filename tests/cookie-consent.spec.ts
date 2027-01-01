import { test, expect } from '@playwright/test'

/**
 * This site has no analytics container (GTM_ID is empty) and sets no cookies of
 * its own, so it shows no consent notice. The banner's own behaviour stays
 * covered by __tests__/components/CookieConsent*.test.tsx. If a GTM_ID is ever
 * set, the notice returns and these tests must assert it instead.
 */
test.describe('Site without cookies', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('contentinfo')).toBeVisible()
  })

  test('sets no cookies', async ({ context }) => {
    expect(await context.cookies()).toEqual([])
  })

  test('shows no consent notice and no preferences button', async ({ page }) => {
    await expect(page.locator('[aria-label="Cookie consent notice"]')).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Cookie Preferences' })).toHaveCount(0)
  })
})
