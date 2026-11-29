import { expect, test, type Locator, type Page, type Route } from '@playwright/test'
import { checkMixedRosterFilter } from './support/attendance-roster'
import { expectReadableText } from './support/readable-text'
import { lesson } from './support/schedule-lesson'

const TODAY = '2026-04-18'
const OCCURRENCE_ID = 'occ-today-evening'
const GROUP_ID = 'group-1'
const CLIENT_ID = 'client-1'
const GROUP_NAME = 'Группа с очень длинным названием для мобильной проверки'
const morning = lesson({
  lessonOccurrenceId: 'occ-today-morning', lessonDate: TODAY, groupName: GROUP_NAME,
  startTime: '08:00', endTime: '09:00', durationMinutes: 60,
})
const evening = { ...morning, lessonOccurrenceId: OCCURRENCE_ID, startTime: '19:00', endTime: '20:00' }

const session = {
  isAuthenticated: true,
  csrfToken: 'coach-csrf-token',
  bootstrapMode: false,
  user: {
    id: 'coach-id',
    fullName: 'Тренер группы',
    login: 'coach',
    role: 'Coach',
    mustChangePassword: false,
    isActive: true,
    landingScreen: 'Attendance',
    allowedSections: ['Attendance', 'Schedule', 'Clients'],
    permissions: {
      canManageUsers: false,
      canManageClients: false,
      canManageGroups: false,
      canManageSettings: false,
      canMarkAttendance: true,
      canViewAuditLog: false,
      canViewFinancialReports: false,
    },
    assignedGroupIds: [GROUP_ID],
  },
}

test.describe('TASK-168 today attendance worklist', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('opens the exact occurrence and refreshes the source list on browser back', async ({ page }) => {
    let todayRequests = 0
    let workbenchOpened = false
    await mockToday(page, { eveningMarked: false, detailsUnavailable: false })
    await page.route('**/api/attendance/lessons/today', async route => {
      todayRequests++
      await fulfillJson(route, {
        today: TODAY,
        items: workbenchOpened ? [] : [{
          ...evening,
          branchName: 'Центральный филиал с длинным названием',
          hallName: 'Большой зал',
          effectiveTrainers: [{
            ...evening.effectiveTrainers[0], fullName: 'Александра Константинопольская',
          }],
          openAttendance: evening.allowedActions.viewAttendance,
          unmarkedClientCount: 3,
        }],
      })
    })

    await page.goto('/attendance')

    const row = page.getByTestId(`attendance-today-row-${OCCURRENCE_ID}`)
    await expect(row).toContainText('Не отмечено 3')
    await expect(row.getByRole('button', { name: /Открыть:/ })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Посещения' })).toHaveCount(1)
    await expect(page.getByText('Посещаемость открывается из занятия')).toHaveCount(0)
    await expectNoHorizontalScroll(page)

    await row.getByRole('button', { name: /Открыть:/ }).click()
    await expect(page).toHaveURL(`/attendance/${OCCURRENCE_ID}?lessonDate=${TODAY}`)
    await expect(page.getByTestId(`attendance-client-card-${CLIENT_ID}`)).toBeVisible()

    workbenchOpened = true
    await page.goBack()

    await expect(page).toHaveURL('/attendance')
    await expect(page.getByText('На сегодня всё отмечено')).toBeVisible()
    await expect(page.getByTestId('attendance-today-refresh')).toBeFocused()
    await expectNoHorizontalScroll(page)
    expect(todayRequests).toBeGreaterThanOrEqual(2)
  })
})

test('two occurrences of one group keep independent marks and restore the refreshed worklist', async ({ page, hasTouch }) => {
  const state = { eveningMarked: false, detailsUnavailable: false }
  await mockToday(page, state)
  await page.goto('/attendance')

  const eveningRow = page.getByTestId(`attendance-today-row-${OCCURRENCE_ID}`)
  const morningRow = page.getByTestId(`attendance-today-row-${morning.lessonOccurrenceId}`)
  const openEvening = eveningRow.getByRole('button', { name: /Открыть:/ })
  await openEvening.scrollIntoViewIfNeeded()
  const sourceScroll = await page.evaluate(() => window.scrollY)
  expect(sourceScroll).toBeGreaterThan(0)
  if (hasTouch) await openEvening.tap()
  else await openEvening.press('Enter')
  await expect(page).toHaveURL(`/attendance/${OCCURRENCE_ID}?lessonDate=${TODAY}`)
  await expect(page.getByRole('heading', { name: GROUP_NAME })).toBeVisible()
  await expect(page.getByText('19:00–20:00', { exact: true })).toBeVisible()
  await page.getByRole('radio', { name: 'Был', exact: true }).click()
  await expect.poll(() => state.eveningMarked).toBe(true)
  await expect(page.getByRole('button', { name: 'Показать всех' })).toBeVisible()

  const back = page.getByRole('button', { name: 'К занятиям на сегодня' })
  if (hasTouch) await back.tap()
  else await back.press('Enter')
  await expect(page).toHaveURL('/attendance')
  await expect(eveningRow).toHaveCount(0)
  await expect(morningRow).toBeFocused()
  await expect.poll(() => page.evaluate((y) => Math.abs(window.scrollY - y), sourceScroll)).toBeLessThanOrEqual(2)
  await morningRow.getByRole('button', { name: /Открыть:/ }).click()
  await expect(page).toHaveURL(`/attendance/${morning.lessonOccurrenceId}?lessonDate=${TODAY}`)
  await expect(page.getByText('08:00–09:00', { exact: true })).toBeVisible()
  const morningCard = page.getByTestId(`attendance-client-card-${CLIENT_ID}`)
  await expect(morningCard.getByRole('radio', { name: 'Не отмечено', exact: true })).toBeChecked()
  const rosterView = page.getByRole('group', { name: 'Показывать клиентов' })
  await expect(rosterView.getByRole('radio', { name: 'Не отмечено', exact: true })).toBeChecked()
})

test('a copied link retries from the keyboard and returns locally in its own tab', async ({ page, context, browserName }) => {
  const state = { eveningMarked: false, detailsUnavailable: true }
  await mockToday(page, state)
  await page.goto('/attendance')
  const direct = await context.newPage()
  await mockToday(direct, state)
  await direct.goto(`/attendance/${OCCURRENCE_ID}?lessonDate=${TODAY}`)
  const back = direct.getByRole('button', { name: 'К занятиям на сегодня' })
  await expect(back).toBeVisible()
  await expect(direct.getByRole('radio')).toHaveCount(0)
  const retry = direct.getByRole('button', { name: 'Повторить', exact: true })
  await expect(retry).toBeVisible()
  state.detailsUnavailable = false
  await retry.press('Enter')
  const heading = direct.getByRole('heading', { name: GROUP_NAME })
  await expect(heading).toBeFocused()

  const sizes = browserName === 'chromium'
    ? [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1440, height: 1000 }]
    : [direct.viewportSize()!]
  for (const size of sizes) {
    await direct.setViewportSize(size)
    const date = direct.getByText('18 апреля 2026', { exact: true })
    const time = direct.getByText('19:00–20:00', { exact: true })
    await expect(date).toBeVisible()
    await expect(time).toBeVisible()
    await expectNoHorizontalScroll(direct)
    await expect(async () => {
      const [titleBox, timeBox, backBox, rowBox] = await Promise.all(
        [heading, time, back, direct.getByTestId(`attendance-client-card-${CLIENT_ID}`)].map(node => node.boundingBox()),
      )
      expect(titleBox!.y + titleBox!.height).toBeLessThanOrEqual(timeBox!.y + 1)
      expect(backBox!.height).toBeGreaterThanOrEqual(44)
      expect(rowBox!.y).toBeGreaterThan(backBox!.y + backBox!.height)
      if (size.width <= 768) expect(backBox!.y).toBeGreaterThanOrEqual(timeBox!.y + timeBox!.height)
      else expect(backBox!.x).toBeGreaterThanOrEqual(titleBox!.x + titleBox!.width)
    }).toPass({ timeout: 5000 })
    await expect(direct.getByRole('radio', { name: 'Был', exact: true })).toBeInViewport()
  }
  await checkMixedRosterFilter(direct, CLIENT_ID, 'client-2')
  await expect(direct).toHaveURL(`/attendance/${OCCURRENCE_ID}?lessonDate=${TODAY}`)
  const depth = await direct.evaluate(() => window.history.length)
  await back.press('Enter')
  await expect(direct).toHaveURL('/attendance')
  expect(await direct.evaluate(() => window.history.length)).toBe(depth)
  await expect(direct.getByTestId(`attendance-today-row-${OCCURRENCE_ID}`)).toBeVisible()
  await expect(page.getByTestId(`attendance-today-row-${OCCURRENCE_ID}`)).toBeVisible()
})

test('TASK-235 keeps the full profile name and radio options together in an eight-client roster', async ({ page, browserName }, info) => {
  const names = [
    'Алексеева Анна Александровна', 'Власов Игорь Павлович', 'Денисова Ольга Ивановна',
    'Захарова Полина Константиновна', 'Орлов Александр Евгеньевич',
    'Петров Максим Александрович', 'Петров Максим Дмитриевич', 'Смирнов Роман Александрович',
  ]
  const roster = attendanceRoster()
  roster.clients = names.map((fullName, index) => ({
    ...roster.clients[0], id: `client-${index + 1}`, fullName,
    membershipWarning: index === 4 || index === 6,
  }))
  await mockToday(page, { eveningMarked: false, detailsUnavailable: false })
  await page.route(`**/api/attendance/lessons/${OCCURRENCE_ID}/clients?**`, route => fulfillJson(route, roster))
  const sizes = browserName === 'chromium' ? [{ width: 390, height: 844 }, { width: 1440, height: 1200 }]
    : [page.viewportSize()!]
  for (const viewport of sizes) {
    await page.setViewportSize(viewport)
    await page.goto(`/attendance/${OCCURRENCE_ID}?lessonDate=${TODAY}`)
    const cards = page.locator('.attendance-client-card')
    await expect(cards).toHaveCount(8)
    await page.evaluate(async () => { await document.fonts.ready; window.scrollTo(0, 0) })
    const target = cards.nth(6)
    const name = target.getByText(names[6], { exact: true })
    const profile = target.getByRole('button', { name: `Открыть карточку клиента ${names[6]}` })
    const action = target.getByRole('radio', { name: 'Был', exact: true })
    const rowHeights = await cards.evaluateAll(elements => elements.map(element => element.getBoundingClientRect().height))
    const profileText = await profile.innerText()
    const nameBox = (await name.boundingBox())!
    const optionBoxes = await target.getByRole('radio').evaluateAll(radios => radios.map(radio => radio.getBoundingClientRect().toJSON()))
    const actionBox = (await action.boundingBox())!
    const nameGap = actionBox.x - nameBox.x - nameBox.width
    const optionGap = optionBoxes[2].x - optionBoxes[1].right
    const boxes = [await profile.evaluate(node => node.getBoundingClientRect().toJSON()), ...optionBoxes]
    for (const [index, box] of boxes.entries()) {
      expect(box.height).toBeGreaterThanOrEqual(44)
      expect(box.width).toBeGreaterThanOrEqual(44)
      for (const sibling of boxes.slice(index + 1)) {
        const gap = Math.max(sibling.left - box.right, box.left - sibling.right, sibling.top - box.bottom, box.top - sibling.bottom)
        expect(gap).toBeGreaterThanOrEqual(8)
      }
    }
    // The selected marker remains distinguishable in grayscale.
    const indicatorWidth = (selector: string) => target.locator(selector).first()
      .evaluate(label => parseFloat(getComputedStyle(label, '::before').borderTopWidth))
    expect(await indicatorWidth('label[data-checked]')).toBeGreaterThan(await indicatorWidth('label:not([data-checked])'))
    let swipes: number | undefined
    if (browserName === 'chromium' && viewport.width === 390) {
      // The same slow 555 px gesture as the initial audit, with no fling after release.
      const cdp = await page.context().newCDPSession(page)
      await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true })
      const navTop = (await page.getByRole('navigation', { name: 'Мобильная навигация' }).boundingBox())!.y
      swipes = 0
      while (swipes < 6 && (await action.boundingBox())!.y + actionBox.height > navTop) {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 190, y: 710 }] })
        for (let step = 1; step <= 10; step++) {
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 190, y: 710 - 55.5 * step }] })
        }
        await page.waitForTimeout(180)
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
        await page.waitForTimeout(80)
        swipes++
      }
      await cdp.detach()
    }
    await info.attach(`roster-${viewport.width}.json`, {
      body: JSON.stringify({ viewport, rowHeights, nameGap, optionGap, swipes }), contentType: 'application/json',
    })
    expect(await profile.evaluate(node => getComputedStyle(node).textDecorationLine)).toBe('underline')
    expect.soft(profileText.trim()).toBe(names[6])
    expect.soft(optionGap).toBeGreaterThanOrEqual(8)
    const imagePath = info.outputPath(`roster-${viewport.width}.png`)
    await target.screenshot({ path: imagePath })
    await info.attach(`roster-${viewport.width}`, { path: imagePath, contentType: 'image/png' })
    const longName = cards.nth(3).getByRole('button')
    await expect(longName).toHaveText(names[3])
    expect(await longName.evaluate(node => node.scrollWidth <= node.clientWidth && node.scrollHeight <= node.clientHeight + 1)).toBe(true)
    if (swipes !== undefined) expect.soft(swipes).toBeLessThan(3)
    if (viewport.width === 1440) expect.soft(nameGap).toBeLessThan(300)
    await expect.soft(target.getByText('Выберите состояние', { exact: true })).toHaveCount(0)
  }
})

test('coach sees the server membership conflict and can recover from a rejected mark', async ({ page, hasTouch }) => {
  const conflict = 'Найдено несколько подходящих абонементов. Обновите карточку клиента или обратитесь к администратору.'
  await mockToday(page, { eveningMarked: false, detailsUnavailable: false })
  const roster = attendanceRoster()
  await page.route(`**/api/attendance/lessons/${OCCURRENCE_ID}/clients?*`, route => fulfillJson(route, {
    ...roster,
    clients: [{ ...roster.clients[0], hasMembershipWarning: true, membershipWarning: conflict }],
  }))
  let writes = 0
  await page.route(`**/api/attendance/lessons/${OCCURRENCE_ID}?*`, route => {
    expect(route.request().method()).toBe('POST')
    expect(route.request().postDataJSON().AttendanceMarks).toEqual([{ ClientId: CLIENT_ID, State: 'Present' }])
    writes += 1
    if (writes === 1) return route.fulfill({ status: 400, json: { errors: { attendanceMarks: [conflict] } } })
    return route.fulfill({ status: 403, json: { title: 'Доступ изменился' } })
  })
  await page.goto(`/attendance/${OCCURRENCE_ID}?lessonDate=${TODAY}`)
  const row = page.getByTestId(`attendance-client-card-${CLIENT_ID}`)
  await expect(row.getByText('Иван Иванов', { exact: true })).toBeVisible()
  await expect(row.getByText(conflict, { exact: true })).toBeVisible()
  await expect(row.getByText(/абонемент/i)).toHaveCount(1)
  await expect(row).not.toContainText(/посещение можно отметить|₽|оплата/i)
  const mark = row.getByRole('radio', { name: 'Был', exact: true })
  if (hasTouch) await mark.tap()
  else await mark.press('Space')
  await expect(row.getByText(/Не сохранено/)).toBeVisible()
  await expect(page.getByText('Сохранено', { exact: true })).toHaveCount(0)
  await row.getByRole('button', { name: 'Повторить' }).click()
  await expect(page.getByText('Занятие недоступно', { exact: true })).toBeVisible()
  await expect(row).toHaveCount(0)
  expect(writes).toBe(2)
})

for (const themeId of ['default-green-v1', 'test-blue-coral-v1']) {
  test('attendance text contrast in ' + themeId, async ({ page, browserName }) => {
    const state = { eveningMarked: false, detailsUnavailable: false }
    await mockToday(page, state)
    await page.route('**/api/config', route => fulfillJson(route, {
      clubName: 'Iron Club', themeId, authBackgroundImageId: 'k4pro-login-v1',
    }))
    const warning = 'У клиента нет текущего абонемента, но отметка посещения доступна.'
    const roster = attendanceRoster()
    let readOnly = false
    await page.route(`**/api/attendance/lessons/${OCCURRENCE_ID}/clients?*`, route => fulfillJson(route, {
      ...roster,
      canEditAttendance: { allowed: !readOnly, reason: readOnly ? 'read-only' : null },
      clients: [
        { ...roster.clients[0], state: state.eveningMarked ? 'Present' : 'Unmarked',
          hasMembershipWarning: true, membershipWarning: warning },
        { ...roster.clients[0], id: 'client-2', fullName: 'Анна Петрова' },
      ],
    }))
    const sizes = browserName === 'chromium'
      ? [{ width: 390, height: 844 }, { width: 1440, height: 1200 }]
      : [page.viewportSize()!]
    for (const size of sizes) {
      readOnly = false
      state.eveningMarked = false
      await page.setViewportSize(size)
      await page.goto('/attendance')
      const sample = (node: Locator, label: string) =>
        expectReadableText(node, `${size.width}-${label}`)
      const lessonRow = page.getByTestId(`attendance-today-row-${OCCURRENCE_ID}`)
      await sample(lessonRow.getByText('Алиса'), 'trainer')
      await lessonRow.getByRole('button').click()
      const filter = page.getByRole('group', { name: 'Показывать клиентов' })
      await filter.getByText('Все', { exact: true }).click()
      const row = page.getByTestId(`attendance-client-card-${CLIENT_ID}`)
      await expect(page.getByTestId('attendance-client-card-client-2')).toBeVisible()
      const explanation = row.getByText(warning, { exact: true })
      await expect(row.getByText(/абонемент/i)).toHaveCount(1)
      await sample(explanation, 'warning-reason')
      expect.soft(await explanation.evaluate(node => parseFloat(getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(14)
      expect.soft(await explanation.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true)
      await sample(row.getByText('Не отмечено', { exact: true }), 'idle-choice')
      let resume!: () => void
      const pending = new Promise<void>(resolve => { resume = resolve })
      await page.route(`**/api/attendance/lessons/${OCCURRENCE_ID}?*`, async route => {
        await pending
        await route.fallback()
      }, { times: 1 })
      await row.getByRole('radio', { name: 'Был', exact: true }).click()
      try {
        await sample(row.getByText('Сохраняем…'), 'pending')
      } finally {
        resume()
      }
      await sample(page.locator('.attendance-confirmation [role=status]'), 'named-confirmation')
      await sample(row.getByText('Сохранено', { exact: true }), 'saved')
      await expect(row.getByRole('radio', { name: 'Был', exact: true })).toBeChecked()
      readOnly = true
      await page.reload()
      await page.getByRole('group', { name: 'Показывать клиентов' }).getByText('Все', { exact: true }).click()
      const denied = 'Занятие доступно только для просмотра.'
      await expect(row.getByText(/отметка посещения доступна/)).toHaveCount(0)
      await sample(row.getByText('Есть предупреждение по абонементу', { exact: true }), 'denied-warning')
      await sample(row.getByText(denied), 'denied-client')
      await sample(page.locator('.attendance-roster-section').getByText(denied).first(), 'denied-lesson')
    }
  })
}

async function mockToday(page: Page, state: { eveningMarked: boolean; detailsUnavailable: boolean }) {
  const filler = Array.from({ length: 24 }, (_, index) => ({
    ...morning, lessonOccurrenceId: `occ-${index}`, groupName: `Группа ${index}`,
  }))
  await page.route(/^https?:\/\/[^/]+\/api\//, async route => {
    const { pathname, searchParams } = new URL(route.request().url())
    const method = route.request().method()
    if (pathname === '/api/config') {
      return fulfillJson(route, { clubName: 'Iron Club', themeId: 'default-green-v1', authBackgroundImageId: 'k4pro-login-v1' })
    }
    if (pathname === '/api/auth/session') return fulfillJson(route, session)
    if (pathname === '/api/attendance/lessons/today') {
      const items = [...filler.slice(0, 12), ...(state.eveningMarked ? [] : [evening]), morning, ...filler.slice(12)]
      return fulfillJson(route, {
        today: TODAY, items: items.map(item => ({
          ...item, openAttendance: item.allowedActions.viewAttendance, unmarkedClientCount: 1,
        })),
      })
    }
    for (const item of [morning, evening]) {
      if (pathname === `/api/schedule/lessons/${item.lessonOccurrenceId}` && method === 'GET') {
        expect(searchParams.get('lessonDate')).toBe(TODAY)
        if (state.detailsUnavailable) return route.fulfill({ status: 503, json: { title: 'Временный сбой' } })
        return fulfillJson(route, item)
      }
      if (pathname === `/api/attendance/lessons/${item.lessonOccurrenceId}/clients` && method === 'GET') {
        expect(searchParams.get('lessonDate')).toBe(TODAY)
        const roster = attendanceRoster()
        roster.clients.push({ ...roster.clients[0], id: 'client-2', fullName: 'Анна Петрова', state: 'Present' })
        if (item === evening && state.eveningMarked) roster.clients[0].state = 'Present'
        return fulfillJson(route, { ...roster, lessonOccurrenceId: item.lessonOccurrenceId })
      }
    }
    if (pathname === `/api/attendance/lessons/${OCCURRENCE_ID}` && method === 'POST') {
      expect(searchParams.get('lessonDate')).toBe(TODAY)
      expect(route.request().postDataJSON()).toEqual({
        LessonDate: TODAY, AttendanceMarks: [{ ClientId: CLIENT_ID, State: 'Present' }],
      })
      state.eveningMarked = true
      return fulfillJson(route, { ...attendanceRoster(), attendanceMarks: [{ clientId: CLIENT_ID, state: 'Present' }] })
    }
    throw new Error(`Unexpected API request: ${method} ${pathname}`)
  })
}

function attendanceRoster() {
  return {
    groupId: GROUP_ID,
    trainingDate: TODAY,
    lessonOccurrenceId: OCCURRENCE_ID,
    lessonDate: TODAY,
    canEditAttendance: { allowed: true, reason: null },
    today: TODAY,
    minTrainingDate: null,
    maxTrainingDate: TODAY,
    clients: [{
      id: CLIENT_ID,
      fullName: 'Иван Иванов',
      state: 'Unmarked',
      groups: [{ id: GROUP_ID, name: 'Группа', isActive: true }],
      photo: null,
      isProfessional: false,
      professionalComment: null,
      hasActiveMembership: true,
      membershipWarning: false,
      membershipWarningMessage: null,
      currentMemberships: [],
    }],
  }
}

async function fulfillJson(route: Route, payload: unknown) {
  await route.fulfill({
    status: 200,
    contentType: 'application/json; charset=utf-8',
    body: JSON.stringify(payload),
  })
}

async function expectNoHorizontalScroll(page: Page) {
  await expect.poll(() => page.evaluate(() => (
    document.documentElement.scrollWidth <= document.documentElement.clientWidth
  ))).toBe(true)
}

test('TASK-232 confirms the exact client, keeps keyboard progress and opens the saved mark without writing', async ({ page, hasTouch }) => {
  const names = [
    'Алексеева Анна Александровна', 'Власов Игорь Павлович', 'Денисова Ольга Ивановна',
    'Захарова Полина Константиновна', 'Орлов Александр Евгеньевич',
    'Петров Максим Александрович', 'Петров Максим Дмитриевич', 'Смирнов Роман Александрович',
  ]
  const postMarks: Array<{ ClientId: string; State: string }> = []
  const roster = attendanceRoster()
  roster.clients = names.map((fullName, index) => ({
    ...roster.clients[0], id: `client-${index + 1}`, fullName,
    state: index < 5 ? 'Present' : 'Unmarked',
  }))
  await mockToday(page, { eveningMarked: false, detailsUnavailable: false })
  await page.route(`**/api/attendance/lessons/${OCCURRENCE_ID}/clients?**`, route => fulfillJson(route, roster))
  let releaseSave!: () => void
  const gate = new Promise<void>(resolve => { releaseSave = resolve })
  await page.route(`**/api/attendance/lessons/${OCCURRENCE_ID}?**`, async route => {
    const [mark] = route.request().postDataJSON().AttendanceMarks
    postMarks.push(mark)
    await gate
    roster.clients.find(client => client.id === mark.ClientId)!.state = mark.State
    return fulfillJson(route, { ...roster, attendanceMarks: [{ clientId: mark.ClientId, state: mark.State }] })
  })
  await page.goto(`/attendance/${OCCURRENCE_ID}?lessonDate=${TODAY}`)
  const group = (index: number) => page.getByRole('radiogroup', { name: names[index], exact: true })
  const mark = (index: number, label: string) => group(index).getByRole('radio', { name: label, exact: true })
  const target = 6
  const selected = mark(target, 'Не отмечено')
  const edit = page.getByRole('button', { name: 'Изменить', exact: true })
  await expect(group(5)).toBeVisible()
  if (hasTouch) {
    await mark(target, 'Был').tap()
  } else {
    const profile = page.getByRole('button', { name: `Открыть карточку клиента ${names[target]}` })
    await profile.focus()
    await page.keyboard.press('Tab')
    await expect(selected).toBeFocused()
    await page.keyboard.press('Shift+Tab')
    await expect(profile).toBeFocused()
    await page.keyboard.press('Tab')
    expect(postMarks).toHaveLength(0)
    await page.keyboard.press('ArrowRight')
  }
  await expect.poll(() => postMarks).toEqual([{ ClientId: 'client-7', State: 'Present' }])
  await expect(group(target).getByRole('radio', { name: 'Был', exact: true })).toBeDisabled()
  await expect(edit).toHaveCount(0)
  releaseSave()
  await expect(group(target)).toHaveCount(0)
  await expect(page.getByRole('status')).toHaveText(`${names[target]} — был`)
  if (!hasTouch) await expect(mark(7, 'Не отмечено')).toBeFocused()
  if (hasTouch) await edit.tap()
  else await edit.press('Enter')
  const present = mark(target, 'Был')
  await expect(present).toBeChecked()
  await expect(present).toBeFocused()
  await expect(present).toBeInViewport()
  const confirmation = page.getByRole('status')
  await expect(confirmation).toBeInViewport()
  const [headerBox, messageBox, focusedBox] = await Promise.all([
    page.locator('.app-shell__header').boundingBox(), confirmation.boundingBox(), present.boundingBox(),
  ])
  expect(messageBox!.y).toBeGreaterThanOrEqual(headerBox!.y + headerBox!.height - 1)
  expect(focusedBox!.y).toBeGreaterThanOrEqual(messageBox!.y + messageBox!.height)
  expect(postMarks).toHaveLength(1)
  if (hasTouch) await mark(target, 'Не был').tap()
  else await present.press('ArrowRight')
  await expect(page.getByRole('status')).toHaveText(`${names[target]} — не был`)
  expect(postMarks[1]).toEqual({ ClientId: 'client-7', State: 'Absent' })

  await page.reload()
  await expect(edit).toHaveCount(0)
  await page.getByTestId('attendance-roster-view-control').getByText('Все', { exact: true }).click()
  await expect(mark(target, 'Не был')).toBeChecked()
  expect(postMarks).toHaveLength(2)
  if (!hasTouch) {
    await page.getByTestId('attendance-roster-view-control').getByText('Не отмечено', { exact: true }).click()
    await mark(7, 'Не отмечено').press('ArrowRight')
    await expect(mark(5, 'Не отмечено')).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(edit).toBeFocused()
    expect(postMarks).toHaveLength(4)
  }
})
