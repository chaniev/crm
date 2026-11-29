import { expect, test } from '@playwright/test'
import { expectReadableText } from './support/readable-text'
import { attentionCard, fulfillJson, mockAttentionApi } from './support/attention'

const lastCheck = '[data-testid="memberships-last-check"]'
const emptyDescription = '.empty-state__description'

for (const themeId of ['default-green-v1', 'test-blue-coral-v1']) {
  test('secondary text on rendered surfaces in ' + themeId, async ({ page }) => {
    let clients: ReturnType<typeof attentionCard>[] = []
    await mockAttentionApi(page, { themeId, onAttentionItems: route => fulfillJson(route, 200, clients) })
    await page.goto('/attention')
    await expectReadableText(page.locator(lastCheck), 'checked-empty')
    await expectReadableText(page.locator(emptyDescription), 'attention-empty')

    clients = [attentionCard()]
    await page.getByRole('button', { name: 'Обновить', exact: true }).click()
    await expect(page.getByTestId('attention-list')).toBeVisible()
    await expectReadableText(page.locator(lastCheck), 'checked-populated')

    await page.route('**/api/attendance/lessons/today', route => fulfillJson(route, 200, { today: '2026-07-12', items: [] }))
    await page.goto('/attendance')
    await expect(page.getByText('На сегодня всё отмечено')).toBeVisible()
    await expectReadableText(page.locator(emptyDescription), 'attendance-empty')
  })
}
