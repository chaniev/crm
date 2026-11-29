import { expect, test, type Page } from '@playwright/test'
import { contrastRatio } from '../src/theme/contrast'
import { HEAD_COACH_SESSION } from './support/attention'

const sale = {
  id: 'current', saleId: 'october', membershipCatalogItemId: 'monthly',
  membershipName: 'Месячный абонемент в группу смешанных единоборств',
  behaviorKind: 'Term', pricingMode: 'CatalogOverride', catalogPrice: 9000,
  paymentRecordedByUserId: 'admin', paymentRecordedByUserName: 'Ольга Климова',
  paymentRecordedAt: '2026-10-26T11:30:00Z', purchaseDate: '2026-10-26',
  individualValidFrom: '2026-10-27', expirationDate: '2026-11-25', paymentDate: '2026-10-25',
  grossAmount: 6000, validFrom: '2026-10-28T12:00:00Z', changeReason: 'Correction',
  coverageKind: 'TargetGroups', entitlementState: 'Active', targetGroups: [],
}
const firstSale = { ...sale, id: 'first', saleId: 'first', grossAmount: 4100, purchaseDate: '2026-09-22' }
const previous = {
  ...sale, id: 'previous', grossAmount: 5200, paymentDate: '2026-10-24',
  individualValidFrom: null, validFrom: '2026-10-26T12:00:00Z', validTo: sale.validFrom,
  changeReason: 'NewPurchase', paymentRecordedByUserName: 'Пётр Волков',
}

async function openMemberships(page: Page, canManageClients = true) {
  await page.route(url => url.pathname.startsWith('/api/'), route => {
    switch (new URL(route.request().url()).pathname) {
      case '/api/config':
        return route.fulfill({ json: { clubName: 'Клуб', themeId: 'default-green-v1' } })
      case '/api/auth/session':
        return route.fulfill({ json: {
          ...HEAD_COACH_SESSION, user: {
            ...HEAD_COACH_SESSION.user, role: canManageClients ? 'Administrator' : 'Coach',
            permissions: { ...HEAD_COACH_SESSION.user.permissions, canManageClients },
          },
        } })
      case '/api/clients/client-1':
        return route.fulfill({ json: {
          id: 'client-1', fullName: 'Анна Сорокина', status: 'Active', businessDate: '2026-11-29',
          groups: [], contacts: [], currentMemberships: [firstSale, sale], hasCurrentMembership: true,
          membershipHistory: [previous, firstSale, sale],
        } })
      case '/api/groups':
        return route.fulfill({ json: { items: [], totalCount: 0 } })
      default:
        return route.fulfill({ json: {} })
    }
  })
  await page.goto('/clients/client-1#memberships')
}

test('saved payment and every version are readable across the history breakpoint', async ({ page }, testInfo) => {
  const viewports = [
    { width: 390, height: 844 },
    { width: 768, height: 844 },
    { width: 769, height: 844 },
  ]
  if (testInfo.project.name === 'chromium') viewports.push({ width: 1440, height: 1200 })
  else viewports.unshift(page.viewportSize()!)
  await openMemberships(page)
  for (const { width, height } of viewports) {
    await page.setViewportSize({ width, height })
    await page.reload()
    await page.getByLabel('Абонемент', { exact: true }).selectOption(sale.saleId)
    await page.evaluate(() => document.fonts.ready.then(() => undefined))
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
    const paid = page.getByText(/Оплата 6\s000\s₽ · 25 окт/)
    const period = page.getByText(/Период действия 27 окт.*25 нояб/)
    await expect(paid).toBeInViewport({ ratio: 1 })
    await expect(period).toBeInViewport({ ratio: 1 })
    await expect(page.getByText(/Оформлен 26 окт/)).toBeVisible()
    if (width === 390 || width === 1440) {
      await testInfo.attach('overview-' + width, { body: await page.screenshot(), contentType: 'image/png' })
    }
    const colors = await paid.evaluate(el => {
      for (let node: Element | null = el; node; node = node.parentElement) {
        const bg = getComputedStyle(node).backgroundColor
        if (bg.startsWith('rgb(')) return [getComputedStyle(el).color, bg]
      }
      throw new Error('Expected an opaque card surface')
    })
    const ratio = contrastRatio(colors[0], colors[1])
    expect(ratio).toBeGreaterThanOrEqual(4.5)
    await testInfo.attach('summary-' + width, { body: JSON.stringify({
      width, ratio, payment: await paid.boundingBox(), period: await period.boundingBox(),
    }), contentType: 'application/json' })

    const toggle = page.getByText('История абонементов', { exact: true })
    if (testInfo.project.use.hasTouch) await toggle.tap()
    else await toggle.click()
    const group = page.locator('.membership-sale-card').filter({ has: page.getByTestId('membership-sale-comment-october') })
    const versions = group.locator('.membership-history-version-card:visible, tbody tr:visible')
    await expect(versions).toHaveCount(2)
    await expect(group.locator('.membership-history-version-card:visible')).toHaveCount(width <= 768 ? 2 : 0)
    for (const [index, amount, paymentDate, start, author] of [
      [0, /6\s000\s₽/, /25 окт/, /27 окт.*25 нояб/, 'Ольга Климова'],
      [1, /5\s200\s₽/, /24 окт/, /26 окт.*25 нояб/, 'Пётр Волков'],
    ] as const) {
      const version = versions.nth(index)
      await expect(version).toContainText(amount)
      await expect(version).toContainText(paymentDate)
      await expect(version).toContainText(start)
      await expect(version).toContainText(author)
    }
  }
})

test('coach with view-only access cannot open the financial tab', async ({ page }) => {
  await openMemberships(page, false)
  await expect(page.getByRole('heading', { name: 'Анна Сорокина' })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Абонементы' })).toHaveCount(0)
  await expect(page.getByText(/Оплата 6\s000/)).toHaveCount(0)
})
