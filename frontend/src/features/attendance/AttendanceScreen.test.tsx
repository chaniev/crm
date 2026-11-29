import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import {
  ApiError,
  getAttendanceGroupClients,
  getAttendanceGroups,
  getAttendanceLessonClients,
  getAttendanceTodayLessons,
  getScheduleLesson,
  saveAttendanceMarks,
  saveAttendanceLessonMarks,
  type AuthenticatedUser,
} from '../../lib/api'
import { renderWithProviders } from '../../test/render'
import { createClientProfileReturnContext } from '../clients/clientProfileReturnState'
import { AttendanceScreen, AttendanceWorkspace } from './AttendanceScreen'

vi.mock('../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/api')>()),
  getAttendanceGroupClients: vi.fn(),
  getAttendanceGroups: vi.fn(),
  getAttendanceLessonClients: vi.fn(),
  getAttendanceTodayLessons: vi.fn(),
  getScheduleLesson: vi.fn(),
  saveAttendanceMarks: vi.fn(),
  saveAttendanceLessonMarks: vi.fn(),
}))

const user = {
  role: 'Coach',
  permissions: { canMarkAttendance: true },
} as AuthenticatedUser
const administratorUser = {
  role: 'Administrator',
  permissions: { canMarkAttendance: true },
} as AuthenticatedUser
const getGroups = vi.mocked(getAttendanceGroups)
const getRoster = vi.mocked(getAttendanceGroupClients)
const getLessonRoster = vi.mocked(getAttendanceLessonClients)
const getLesson = vi.mocked(getScheduleLesson)
const getTodayLessons = vi.mocked(getAttendanceTodayLessons)
const saveMarks = vi.mocked(saveAttendanceMarks)
const saveLessonMarks = vi.mocked(saveAttendanceLessonMarks)

const lessonTarget = { lessonOccurrenceId: 'lesson-1', lessonDate: '2026-07-12' }
const allowed = { allowed: true, reason: null }
const denied = { allowed: false, reason: 'forbidden' }
const lesson = {
  ...lessonTarget,
  sourceKind: 'Recurring',
  isMaterialized: true,
  lessonSeriesId: 'series-1',
  startTime: '18:30',
  durationMinutes: 90,
  endTime: '20:00',
  groupId: 'group-1',
  groupName: 'Вечерняя',
  groupTypeId: 'type-1',
  groupTypeName: 'Самбо',
  branchId: 'branch-1',
  branchName: 'Центр',
  hallId: 'hall-1',
  hallName: 'Большой зал',
  effectiveTrainers: [],
  status: 'Scheduled',
  hasAttendanceMarks: false,
  allowedActions: {
    viewAttendance: allowed, editAttendance: allowed,
    edit: denied, move: denied, cancel: denied, restore: denied,
    assignTrainerSubstitution: denied, cancelTrainerSubstitution: denied,
  },
  revision: 'revision-1',
} satisfies Awaited<ReturnType<typeof getScheduleLesson>>

const lessonRoster = {
  ...lessonTarget,
  groupId: lesson.groupId,
  trainingDate: lesson.lessonDate,
  today: '2026-07-12',
  minTrainingDate: '2026-07-10',
  maxTrainingDate: '2026-07-12',
  clients: [buildClient('client-1', 'Иван Иванов', 'Unmarked')],
} satisfies Awaited<ReturnType<typeof getAttendanceLessonClients>>

beforeEach(() => {
  window.history.replaceState(null, '', '/attendance')
  window.scrollTo = vi.fn()
  getGroups.mockReset()
  getRoster.mockReset()
  getLessonRoster.mockReset()
  getLesson.mockReset()
  getLesson.mockResolvedValue(lesson)
  getTodayLessons.mockReset()
  saveMarks.mockReset()
  saveLessonMarks.mockReset()
  getGroups.mockResolvedValue({
    groups: [{ id: 'group-1', name: 'Вечерняя' }],
    today: '2026-07-12',
    minTrainingDate: '2026-07-10',
    maxTrainingDate: '2026-07-12',
  })
  getRoster.mockResolvedValue({
    groupId: 'group-1',
    trainingDate: '2026-07-12',
    today: '2026-07-12',
    minTrainingDate: '2026-07-10',
    maxTrainingDate: '2026-07-12',
    clients: [{
      id: 'client-1',
      fullName: 'Иван Иванов',
      state: 'Unmarked',
      groups: [],
      photo: null,
      isProfessional: false,
      professionalComment: null,
      hasActiveMembership: true,
      membershipWarning: false,
      currentMemberships: [],
    }],
  })
  getLessonRoster.mockResolvedValue(lessonRoster)
  saveLessonMarks.mockResolvedValue({
    groupId: 'group-1',
    trainingDate: '2026-07-12',
    lessonOccurrenceId: 'lesson-1',
    lessonDate: '2026-07-12',
    today: '2026-07-12',
    minTrainingDate: '2026-07-10',
    maxTrainingDate: '2026-07-12',
    attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
  })
  getTodayLessons.mockResolvedValue({
    today: '2026-07-12',
    partial: false,
    items: [{
      lessonOccurrenceId: 'lesson-today-1',
      lessonDate: '2026-07-12',
      groupId: 'group-1',
      groupName: 'Вечерняя',
      startTime: '18:30',
      endTime: '20:00',
      branchName: 'Центр',
      hallName: 'Большой зал',
      effectiveTrainers: [{ trainerId: 'trainer-1', fullName: 'Анна Смирнова', kind: 'Permanent' }],
      openAttendance: { allowed: true, reason: null },
      unmarkedClientCount: 3,
    }],
  })
})

describe('AttendanceWorkspace', () => {
  test('top-level Attendance loads today worklist and opens exact occurrence', async () => {
    const onOpenLesson = vi.fn()
    renderWithProviders(<AttendanceScreen onOpenLesson={onOpenLesson} user={user} />)

    const row = await screen.findByTestId('attendance-today-row-lesson-today-1')
    expect(within(row).getByText('18:30–20:00')).toBeVisible()
    expect(within(row).getByText('Вечерняя')).toBeVisible()
    expect(within(row).getByText('Центр · Большой зал')).toBeVisible()
    expect(within(row).getByText('Анна Смирнова')).toBeVisible()
    expect(within(row).getByText('Не отмечено 3')).toBeVisible()
    fireEvent.click(within(row).getByRole('button', { name: /Открыть: Вечерняя/ }))

    expect(onOpenLesson).toHaveBeenCalledWith('lesson-today-1', '2026-07-12')
    expect(window.history.state.attendanceTodayReturn).toMatchObject({
      anchorLessonOccurrenceId: 'lesson-today-1',
      nextLessonOccurrenceId: null,
    })
    expect(getGroups).not.toHaveBeenCalled()
    expect(getRoster).not.toHaveBeenCalled()
    expect(saveMarks).not.toHaveBeenCalled()
  })

  test('today worklist keeps valid rows visible when the response is partial', async () => {
    getTodayLessons.mockResolvedValueOnce({
      ...(await getTodayLessons()),
      partial: true,
    })

    renderWithProviders(<AttendanceScreen user={user} />)

    expect(await screen.findByText('Часть занятий не загрузилась')).toBeVisible()
    expect(screen.getByTestId('attendance-today-row-lesson-today-1')).toBeVisible()
  })

  test('today worklist shows one neutral empty state with explicit refresh', async () => {
    getTodayLessons.mockResolvedValueOnce({ today: '2026-07-12', partial: false, items: [] })

    renderWithProviders(<AttendanceScreen user={user} />)

    expect(await screen.findByText('На сегодня всё отмечено')).toBeVisible()
    expect(screen.getByTestId('attendance-today-refresh')).toBeVisible()
    expect(screen.queryByRole('link', { name: /расписание/i })).not.toBeInTheDocument()
  })

  test('today worklist shows backend error and retries', async () => {
    getTodayLessons
      .mockRejectedValueOnce(new ApiError('Сервис временно недоступен.', 503))
      .mockResolvedValueOnce({ today: '2026-07-12', partial: false, items: [] })

    renderWithProviders(<AttendanceScreen user={user} />)

    expect(await screen.findByText('Сервис временно недоступен.')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Повторить' }))
    expect(await screen.findByText('На сегодня всё отмечено')).toBeVisible()
    expect(getTodayLessons).toHaveBeenCalledTimes(2)
  })

  test('direct lesson entry identifies the selected group, date and interval above its roster', async () => {
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)

    await screen.findByTestId('attendance-client-card-client-1')
    expect(screen.getByRole('heading', { name: 'Вечерняя' })).toBeVisible()
    expect(screen.getByText('12 июля 2026')).toBeVisible()
    expect(screen.getByText('18:30–20:00')).toBeVisible()
    expect(getLesson).toHaveBeenCalledWith('lesson-1', '2026-07-12', expect.any(AbortSignal))
  })

  test.each([
    { name: 'Был', state: 'Present', previous: 'Unmarked' },
    { name: 'Не был', state: 'Absent', previous: 'Unmarked' },
    { name: 'Не отмечено', state: 'Unmarked', previous: 'Present' },
  ] as const)('saves "$name" for the exact occurrence and date, then refreshes its roster', async ({ name, state, previous }) => {
    getLessonRoster.mockResolvedValue({
      ...lessonRoster, clients: [buildClient('client-1', 'Иван Иванов', previous)],
    })
    saveLessonMarks.mockResolvedValueOnce({
      ...lessonRoster,
      attendanceMarks: [{ clientId: 'client-1', state }],
    })
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)

    if (previous === 'Present') fireEvent.click(await screen.findByRole('button', { name: 'Показать всех' }))
    const card = await screen.findByTestId('attendance-client-card-client-1')
    expect(getLessonRoster).toHaveBeenCalledWith('lesson-1', lessonTarget.lessonDate, expect.any(AbortSignal))
    expect(screen.queryByText('lesson-1')).not.toBeInTheDocument()
    fireEvent.click(within(card).getByRole('radio', { name }))

    await waitFor(() => expect(saveLessonMarks).toHaveBeenCalledWith('lesson-1', {
      lessonDate: lessonTarget.lessonDate,
      trainingDate: lessonTarget.lessonDate,
      attendanceMarks: [{ clientId: 'client-1', state }],
    }))
    await waitFor(() => expect(getLessonRoster).toHaveBeenCalledTimes(2))
    expect(screen.getByRole('status')).toHaveTextContent(`Иван Иванов — ${name.toLowerCase()}`)
    fireEvent.click(screen.getByRole('button', { name: 'Изменить' }))
    const group = screen.getByRole('radiogroup', { name: 'Иван Иванов' })
    expect(within(group).getByRole('radio', { name })).toHaveFocus()
    expect(saveLessonMarks).toHaveBeenCalledOnce()
    expect(getLessonRoster.mock.calls[1].slice(0, 2)).toEqual(['lesson-1', lessonTarget.lessonDate])
  })

  test.each([
    { lessonOccurrenceId: 'another-lesson' },
    { trainingDate: '2026-07-11' },
    { attendanceMarks: [{ clientId: 'another-client', state: 'Present' as const }] },
  ])('requires the current lesson, date and client in the reply before announcing success %j', async (overrides) => {
    saveLessonMarks.mockResolvedValueOnce({
      ...lessonRoster, attendanceMarks: [{ clientId: 'client-1', state: 'Present' }], ...overrides,
    })
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    fireEvent.click(await screen.findByRole('radio', { name: 'Был' }))
    expect(await screen.findByRole('button', { name: 'Повторить' })).toBeVisible()
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(screen.queryByRole('button', { name: 'Изменить' })).not.toBeInTheDocument()
  })

  test('confirms the server state for the named client only after a successful retry', async () => {
    saveLessonMarks.mockRejectedValueOnce(new ApiError('Offline', 503)).mockResolvedValueOnce({
      ...lessonRoster, attendanceMarks: [{ clientId: 'client-1', state: 'Absent' }],
    })
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    fireEvent.click(await screen.findByRole('radio', { name: 'Был' }))
    const retry = await screen.findByRole('button', { name: 'Повторить' })
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    fireEvent.click(retry)
    expect(await screen.findByText('Иван Иванов — не был')).toBeVisible()
    expect(saveLessonMarks).toHaveBeenCalledTimes(2)
  })

  test('a late save cannot confirm or open a mark in another lesson', async () => {
    const pending = createDeferred<Awaited<ReturnType<typeof saveAttendanceLessonMarks>>>()
    saveLessonMarks.mockReturnValueOnce(pending.promise)
    const next = { ...lessonTarget, lessonOccurrenceId: 'other' }
    getLesson.mockResolvedValueOnce(lesson).mockResolvedValueOnce({ ...lesson, ...next })
    getLessonRoster.mockResolvedValueOnce(lessonRoster).mockResolvedValueOnce({ ...lessonRoster, ...next })
    const { rerender } = renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    fireEvent.click(await screen.findByRole('radio', { name: 'Был' }))
    rerender(<AttendanceScreen lessonTarget={next} user={user} />)
    await screen.findByRole('radiogroup', { name: 'Иван Иванов' })
    await act(() => pending.resolve({ ...lessonRoster, attendanceMarks: [{ clientId: 'client-1', state: 'Present' }] }))
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(screen.queryByRole('button', { name: 'Изменить' })).not.toBeInTheDocument()
    expect(within(screen.getByRole('radiogroup', { name: 'Иван Иванов' })).getByRole('radio', { name: 'Не отмечено' })).toBeChecked()
  })

  test('a second pending save cannot reopen confirmation after lesson access is revoked', async () => {
    const stale = createDeferred<Awaited<ReturnType<typeof saveAttendanceLessonMarks>>>()
    getLessonRoster.mockResolvedValueOnce({
      ...lessonRoster, clients: [...lessonRoster.clients, buildClient('client-2', 'Анна Петрова', 'Unmarked')],
    })
    saveLessonMarks.mockReturnValueOnce(stale.promise).mockRejectedValueOnce(new ApiError('Forbidden', 403))
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    const first = await screen.findByRole('radiogroup', { name: 'Иван Иванов' })
    fireEvent.click(within(first).getByRole('radio', { name: 'Был' }))
    const second = screen.getByRole('radiogroup', { name: 'Анна Петрова' })
    fireEvent.click(within(second).getByRole('radio', { name: 'Был' }))
    await waitFor(() => expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument())
    await act(() => stale.resolve({ ...lessonRoster, attendanceMarks: [{ clientId: 'client-1', state: 'Present' }] }))
    expect(screen.queryByRole('button', { name: 'Изменить' })).not.toBeInTheDocument()
    expect(screen.queryByText('Иван Иванов — был')).not.toBeInTheDocument()
  })

  test('switches lesson roster views while a mark is pending and filters it only after confirmation', async () => {
    const markedClient = buildClient('client-2', 'Анна Петрова', 'Present')
    const roster = { ...lessonRoster, clients: [...lessonRoster.clients, markedClient] }
    getLessonRoster.mockResolvedValueOnce(roster).mockResolvedValue({
      ...roster, clients: [buildClient('client-1', 'Иван Иванов', 'Present'), markedClient],
    })
    const pendingSave = createDeferred<Awaited<ReturnType<typeof saveAttendanceLessonMarks>>>()
    saveLessonMarks.mockReturnValueOnce(pendingSave.promise)
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)

    const card = await screen.findByTestId('attendance-client-card-client-1')
    expect(screen.queryByTestId('attendance-client-card-client-2')).not.toBeInTheDocument()
    fireEvent.click(within(card).getByRole('radio', { name: 'Был' }))

    const view = within(screen.getByRole('group', { name: 'Показывать клиентов' }))
    for (const mode of ['Все', 'Не отмечено']) {
      const option = view.getByRole('radio', { name: mode })
      fireEvent.click(option)
      expect(option).toBeChecked()
      const pendingCard = screen.getByTestId('attendance-client-card-client-1')
      expect(pendingCard).toBeVisible()
      const pendingMark = within(pendingCard).getByRole('radio', { name: 'Был' })
      expect(pendingMark).toBeChecked()
      expect(pendingMark).toHaveAttribute('aria-disabled', 'true')
      if (mode === 'Все') {
        const markedCard = screen.getByTestId('attendance-client-card-client-2')
        expect(within(markedCard).getByRole('radio', { name: 'Был' })).toBeChecked()
      } else {
        expect(screen.queryByTestId('attendance-client-card-client-2')).not.toBeInTheDocument()
      }
    }
    expect(saveLessonMarks).toHaveBeenCalledTimes(1)
    expect(getLessonRoster).toHaveBeenCalledTimes(1)

    await act(() => pendingSave.resolve({
      ...lessonRoster, attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
    }))
    expect(screen.queryByTestId('attendance-client-card-client-1')).not.toBeInTheDocument()
    expect(getLessonRoster).toHaveBeenCalledTimes(2)
    expect(saveLessonMarks).toHaveBeenCalledTimes(1)
  })

  test.each([
    { failFirstRetry: false, postFirst: false },
    { failFirstRetry: true, postFirst: false },
    { failFirstRetry: false, postFirst: true },
  ])('completes a pending mark across a roster retry %j', async ({ failFirstRetry, postFirst }) => {
    const second = buildClient('client-2', 'Анна Петрова', 'Unmarked')
    const roster = { ...lessonRoster, clients: [...lessonRoster.clients, second] }
    const pendingSave = createDeferred<Awaited<ReturnType<typeof saveAttendanceLessonMarks>>>()
    getLessonRoster.mockResolvedValue(roster).mockResolvedValueOnce(roster)
      .mockRejectedValueOnce(new ApiError('Offline', 503))
    if (failFirstRetry) getLessonRoster.mockRejectedValueOnce(new ApiError('Offline', 503))
    const retryRead = createDeferred<typeof roster>()
    getLessonRoster.mockReturnValueOnce(retryRead.promise)

    const firstMark = { ...lessonRoster, attendanceMarks: [{ clientId: 'client-1', state: 'Present' as const }] }
    saveLessonMarks.mockResolvedValueOnce(firstMark).mockReturnValueOnce(pendingSave.promise)
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    const firstCard = await screen.findByTestId('attendance-client-card-client-1')
    fireEvent.click(within(firstCard).getByRole('radio', { name: 'Был' }))
    const retry = await screen.findByRole('button', { name: 'Повторить обновление списка' })
    fireEvent.click(within(screen.getByTestId('attendance-client-card-client-2')).getByRole('radio', { name: 'Был' }))
    fireEvent.click(retry)
    if (failFirstRetry) {
      const retryAgain = await screen.findByRole('button', { name: 'Повторить' })
      expect(screen.queryByRole('radio')).not.toBeInTheDocument()
      fireEvent.click(retryAgain)
    }

    await waitFor(() => expect(getLesson).toHaveBeenCalledTimes(failFirstRetry ? 3 : 2))
    const completeSave = () => pendingSave.resolve({
      ...lessonRoster, attendanceMarks: [{ clientId: 'client-2', state: 'Present' }],
    })
    if (postFirst) {
      await act(completeSave)
      await act(() => retryRead.resolve(roster))
      await screen.findByRole('heading', { name: lesson.groupName })
    } else {
      await act(() => retryRead.resolve(roster))
      const pendingCard = await screen.findByTestId('attendance-client-card-client-2')
      expect(within(pendingCard).getByRole('radio', { name: 'Был' })).toHaveAttribute('aria-disabled', 'true')
      await act(completeSave)
    }
    await waitFor(() => expect(screen.queryByTestId('attendance-client-card-client-2')).not.toBeInTheDocument())
  })

  test('occurrence route captures backend roster group for client return navigation', async () => {
    const onOpenClient = vi.fn()
    renderWithProviders(
      <AttendanceWorkspace
        lessonTarget={{
          lessonOccurrenceId: 'lesson-1',
          lessonDate: '2026-07-12',
        }}
        onOpenClient={onOpenClient}
        user={user}
      />,
    )

    const card = await screen.findByTestId('attendance-client-card-client-1')
    fireEvent.click(
      within(card).getByRole('button', {
        name: 'Открыть карточку клиента Иван Иванов',
      }),
    )

    expect(onOpenClient).toHaveBeenCalledWith(
      'client-1',
      {
        kind: 'attendance',
        route: {
          kind: 'attendanceLesson',
          lessonOccurrenceId: 'lesson-1',
          lessonDate: '2026-07-12',
        },
        groupId: 'group-1',
        lessonOccurrenceId: 'lesson-1',
        lessonDate: '2026-07-12',
        trainingDate: '2026-07-12',
        rosterView: 'unmarked',
        anchorClientId: 'client-1',
      },
    )
  })

  test.each([true, false])('filters a mixed occurrence roster without reads or writes (canEdit=%s)', async (canEdit) => {
    getLessonRoster.mockResolvedValueOnce({
      ...lessonRoster,
      clients: [...lessonRoster.clients, buildClient('client-2', 'Анна Петрова', 'Present')],
      today: canEdit ? lessonTarget.lessonDate : '2026-07-11',
      maxTrainingDate: canEdit ? lessonTarget.lessonDate : '2026-07-11',
      canEditAttendance: canEdit ? allowed : { allowed: false, reason: 'future-lesson' },
    })
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)

    const unmarkedCard = await screen.findByTestId('attendance-client-card-client-1')
    const filter = within(screen.getByRole('group', { name: 'Показывать клиентов' }))
    expect(filter.getByRole('radio', { name: 'Не отмечено' })).toBeChecked()
    expect(screen.queryByTestId('attendance-client-card-client-2')).not.toBeInTheDocument()

    fireEvent.click(filter.getByRole('radio', { name: 'Все' }))
    const markedCard = screen.getByTestId('attendance-client-card-client-2')
    expect(within(unmarkedCard).getByRole('radio', { name: 'Не отмечено' })).toBeChecked()
    expect(within(markedCard).getByRole('radio', { name: 'Был' })).toBeChecked()
    if (!canEdit) {
      expect(unmarkedCard).toHaveTextContent('Будущее занятие доступно только для просмотра.')
      for (const row of [unmarkedCard, markedCard]) {
        for (const mark of within(row).getAllByRole('radio')) expect(mark).toBeDisabled()
      }
    }
    fireEvent.click(filter.getByRole('radio', { name: 'Не отмечено' }))
    expect(screen.queryByTestId('attendance-client-card-client-2')).not.toBeInTheDocument()
    expect(unmarkedCard).toBeVisible()
    expect(getLessonRoster).toHaveBeenCalledTimes(1)
    expect(saveLessonMarks).not.toHaveBeenCalled()
  })

  test.each(['roster first', 'details first'])('withholds both pieces until both reads succeed (%s)', async (order) => {
    const details = createDeferred<typeof lesson>()
    const roster = createDeferred<typeof lessonRoster>()
    getLesson.mockReturnValueOnce(details.promise)
    getLessonRoster.mockReturnValueOnce(roster.promise)
    const onReturn = vi.fn()
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} lessonReturnToSchedule onReturnFromLesson={onReturn} user={user} />)

    await waitFor(() => {
      expect(getLesson).toHaveBeenCalledTimes(1)
      expect(getLessonRoster).toHaveBeenCalledTimes(1)
    })
    if (order === 'roster first') await act(() => roster.resolve(lessonRoster))
    else await act(() => details.resolve(lesson))
    expect(screen.queryByRole('heading', { name: lesson.groupName })).not.toBeInTheDocument()
    expect(screen.queryByText('Иван Иванов')).not.toBeInTheDocument()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'К расписанию' }))
    expect(onReturn).toHaveBeenCalledOnce()

    if (order === 'roster first') await act(() => details.resolve(lesson))
    else await act(() => roster.resolve(lessonRoster))
    expect(await screen.findByRole('heading', { name: lesson.groupName })).toBeVisible()
    expect(screen.getByText('Иван Иванов')).toBeVisible()
  })

  test('uses the selected interval after a move and distinguishes another group at the same time', async () => {
    const moved = { ...lesson, lessonOccurrenceId: 'moved', startTime: '20:15', endTime: '21:45' }
    const oneOff = { ...moved, sourceKind: 'OneOff', lessonSeriesId: null, lessonOccurrenceId: 'one-off',
      groupId: 'group-2', groupName: 'Юниоры — группа вечерней подготовки к региональному первенству по самбо' } as const
    getLesson.mockResolvedValueOnce(lesson).mockResolvedValueOnce(moved).mockResolvedValueOnce(oneOff)
    getLessonRoster.mockResolvedValueOnce(lessonRoster)
      .mockResolvedValueOnce({ ...lessonRoster, lessonOccurrenceId: moved.lessonOccurrenceId })
      .mockResolvedValueOnce({ ...lessonRoster, lessonOccurrenceId: oneOff.lessonOccurrenceId, groupId: oneOff.groupId, clients: [] })
    const { rerender } = renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    expect(await screen.findByText('18:30–20:00')).toBeVisible()
    rerender(<AttendanceScreen lessonTarget={{ ...lessonTarget, lessonOccurrenceId: moved.lessonOccurrenceId }} user={user} />)
    expect(await screen.findByText('20:15–21:45')).toBeVisible()
    expect(screen.getByRole('heading', { name: lesson.groupName })).toBeVisible()
    expect(screen.queryByText('18:30–20:00')).not.toBeInTheDocument()
    rerender(<AttendanceScreen lessonTarget={{ ...lessonTarget, lessonOccurrenceId: oneOff.lessonOccurrenceId }} user={user} />)
    expect(await screen.findByRole('heading', { name: oneOff.groupName })).toBeVisible()
    expect(screen.getByText('20:15–21:45')).toBeVisible()
    expect(screen.getByText('В выбранной группе пока нет клиентов')).toBeVisible()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
  })

  test('discards late reads when the route changes date or occurrence and disables stale rows', async () => {
    const stale = createDeferred<typeof lesson>()
    const staleTarget = { ...lessonTarget, lessonDate: '2026-07-11' }
    const latest = { ...lesson, lessonOccurrenceId: 'other', groupName: 'Утренняя', startTime: '08:00', endTime: '09:30' }
    const latestRoster = createDeferred<typeof lessonRoster>()
    const refreshedRoster = { ...lessonRoster, lessonOccurrenceId: latest.lessonOccurrenceId }
    saveLessonMarks.mockResolvedValueOnce({
      ...refreshedRoster, attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
    })
    getLesson.mockResolvedValueOnce(lesson).mockReturnValueOnce(stale.promise).mockResolvedValueOnce(latest)
    getLessonRoster.mockResolvedValueOnce(lessonRoster)
      .mockResolvedValueOnce({ ...lessonRoster, ...staleTarget, trainingDate: staleTarget.lessonDate })
      .mockReturnValueOnce(latestRoster.promise).mockResolvedValueOnce(refreshedRoster)
    const { rerender } = renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    await screen.findByRole('radio', { name: 'Был' })
    rerender(<AttendanceScreen lessonTarget={staleTarget} user={user} />)
    expect(screen.queryByRole('heading', { name: lesson.groupName })).not.toBeInTheDocument()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    await waitFor(() => expect(getLesson).toHaveBeenLastCalledWith('lesson-1', staleTarget.lessonDate, expect.any(AbortSignal)))
    rerender(<AttendanceScreen lessonTarget={{ ...lessonTarget, lessonOccurrenceId: latest.lessonOccurrenceId }} user={user} />)
    await act(() => latestRoster.resolve(refreshedRoster))
    await screen.findByRole('heading', { name: latest.groupName })
    await act(() => stale.resolve({ ...lesson, ...staleTarget }))
    expect(screen.getByRole('heading', { name: latest.groupName })).toBeVisible()
    expect(screen.getByText('08:00–09:30')).toBeVisible()
    fireEvent.click(screen.getByRole('radio', { name: 'Был' }))
    await waitFor(() => expect(saveLessonMarks).toHaveBeenCalledWith('other', {
      lessonDate: latest.lessonDate, trainingDate: latest.lessonDate, attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
    }))
  })

  test('retries a partial failure for the same pair and restores focus to the group name', async () => {
    getLesson.mockRejectedValueOnce(new ApiError('Ошибка чтения', 503))
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} onReturnFromLesson={vi.fn()} user={user} />)
    const retry = await screen.findByRole('button', { name: 'Повторить' })
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    expect(screen.queryByText('Иван Иванов')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'К занятиям на сегодня' })).toBeVisible()
    fireEvent.click(retry)
    const heading = await screen.findByRole('heading', { name: lesson.groupName })
    await waitFor(() => expect(heading).toHaveFocus())
    for (const read of [getLesson, getLessonRoster]) {
      expect(read).toHaveBeenCalledTimes(2)
      expect(read).toHaveBeenLastCalledWith('lesson-1', lessonTarget.lessonDate, expect.any(AbortSignal))
    }
  })

  test.each([
    ['details', 403], ['details', 404], ['roster', 403], ['roster', 404],
  ] as const)('hides details and roster when %s rejects with %s', async (endpoint, status) => {
    const read = endpoint === 'details' ? getLesson : getLessonRoster
    read.mockRejectedValueOnce(new ApiError('Занятие не найдено', status))
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} onReturnFromLesson={vi.fn()} user={user} />)
    expect(await screen.findByText('Занятие недоступно')).toBeVisible()
    expect(screen.getByRole('button', { name: 'К занятиям на сегодня' })).toBeVisible()
    expect(screen.queryByRole('heading', { name: lesson.groupName })).not.toBeInTheDocument()
    expect(screen.queryByText('Иван Иванов')).not.toBeInTheDocument()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    expect(saveLessonMarks).not.toHaveBeenCalled()
  })

  test('withholds details and clients when the server disallows viewing attendance', async () => {
    getLesson.mockResolvedValueOnce({ ...lesson, allowedActions: { ...lesson.allowedActions, viewAttendance: denied } })
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    expect(await screen.findByText('Занятие недоступно')).toBeVisible()
    expect(screen.queryByRole('heading', { name: lesson.groupName })).not.toBeInTheDocument()
    expect(screen.queryByText('Иван Иванов')).not.toBeInTheDocument()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    expect(saveLessonMarks).not.toHaveBeenCalled()
  })

  test.each([
    [{ lessonOccurrenceId: 'another' }, {}], [{ lessonDate: '2026-07-11' }, {}],
    [{ groupName: '' }, {}], [{ endTime: '' }, {}],
    [{}, { groupId: 'another' }], [{}, { lessonDate: '2026-07-11' }],
    [{}, { lessonOccurrenceId: 'another' }], [{}, { trainingDate: '2026-07-11' }],
  ])('rejects missing or mismatched identity and context %j %j', async (detailOverrides, rosterOverrides) => {
    getLesson.mockResolvedValueOnce({ ...lesson, ...detailOverrides })
    getLessonRoster.mockResolvedValueOnce({ ...lessonRoster, ...rosterOverrides })
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    expect(await screen.findByRole('button', { name: 'Повторить' })).toBeVisible()
    expect(screen.queryByRole('heading', { name: lesson.groupName })).not.toBeInTheDocument()
    expect(screen.queryByText('Иван Иванов')).not.toBeInTheDocument()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    expect(saveLessonMarks).not.toHaveBeenCalled()
  })

  test.each([
    ['2026-07-11', /будущее занятие доступно только для просмотра/i],
    ['2026-07-12', /^Занятие доступно только для просмотра\.?$/],
  ] as const)('applies the schedule read-only decision using server today %s without a roster edit flag', async (today, reason) => {
    getLesson.mockResolvedValueOnce({ ...lesson, allowedActions: {
      ...lesson.allowedActions, editAttendance: { allowed: false, reason: 'attendance-date-unavailable' },
    } })
    getLessonRoster.mockResolvedValueOnce({ ...lessonRoster, today })
    renderWithProviders(<AttendanceScreen lessonTarget={lessonTarget} user={user} />)
    const card = await screen.findByTestId('attendance-client-card-client-1')
    expect(within(card).getByText(reason)).toBeVisible()
    for (const control of within(card).getAllByRole('radio')) expect(control).toBeDisabled()
    fireEvent.click(within(card).getByRole('radio', { name: 'Был' }))
    expect(saveLessonMarks).not.toHaveBeenCalled()
  })

  test('keeps the group roster read-only after an explicit edit denial', async () => {
    getRoster.mockResolvedValue({
      groupId: 'group-1',
      trainingDate: lessonRoster.trainingDate,
      today: lessonRoster.today,
      minTrainingDate: lessonRoster.minTrainingDate,
      maxTrainingDate: lessonRoster.maxTrainingDate,
      clients: lessonRoster.clients,
      canEditAttendance: { allowed: false, reason: 'attendance-forbidden' },
    })
    renderWithProviders(<AttendanceWorkspace user={user} />)
    const card = await screen.findByTestId('attendance-client-card-client-1')
    expect(within(card).getByText('Сервер не разрешил изменять посещаемость этого занятия.')).toBeVisible()
    expect(within(card).getByRole('radio', { name: 'Был' })).toBeDisabled()
    expect(saveMarks).not.toHaveBeenCalled()
  })

  test('captures the selected attendance group, date, view and exact client', async () => {
    const onOpenClient = vi.fn()
    renderWithProviders(
      <AttendanceWorkspace onOpenClient={onOpenClient} user={user} />,
    )

    const card = await screen.findByTestId('attendance-client-card-client-1')
    fireEvent.click(
      within(screen.getByTestId('attendance-roster-view-control')).getByRole(
        'radio',
        { name: 'Все' },
      ),
    )
    fireEvent.click(
      within(card).getByRole('button', {
        name: 'Открыть карточку клиента Иван Иванов',
      }),
    )

    expect(onOpenClient).toHaveBeenCalledWith(
      'client-1',
      {
        kind: 'attendance',
        route: { kind: 'section', section: 'Attendance' },
        groupId: 'group-1',
        trainingDate: '2026-07-12',
        rosterView: 'all',
        anchorClientId: 'client-1',
      },
    )
  })

  test('reconciles a stale group after scope load while preserving a valid date and view', async () => {
    const initialReturnContext = createClientProfileReturnContext({
      origin: {
        kind: 'attendance',
        route: { kind: 'section', section: 'Attendance' },
        groupId: 'stale-group',
        trainingDate: '2026-07-11',
        rosterView: 'all',
        anchorClientId: 'client-1',
      },
      originEntryKey: 'client-profile:attendance-stale-group',
      returnDepth: 0,
    })

    renderWithProviders(
      <AttendanceWorkspace
        initialReturnContext={initialReturnContext}
        onOpenClient={vi.fn()}
        user={user}
      />,
    )

    await screen.findByTestId('attendance-client-card-client-1')
    expect(getRoster).toHaveBeenCalledWith(
      'group-1',
      '2026-07-11',
      expect.any(AbortSignal),
    )
    expect(
      getRoster.mock.calls.some(([groupId]) => groupId === 'stale-group'),
    ).toBe(false)
    expect(
      within(screen.getByTestId('attendance-roster-view-control')).getByRole(
        'radio',
        { name: 'Все' },
      ),
    ).toBeChecked()
    expect(screen.getByText(/группа.*измен/i)).toBeVisible()
    await waitFor(() =>
      expect(
        screen.getByRole('button', {
          name: 'Открыть карточку клиента Иван Иванов',
        }),
      ).toHaveFocus(),
    )
  })

  test('reconciles a stale date to today while preserving an allowed group', async () => {
    const initialReturnContext = createClientProfileReturnContext({
      origin: {
        kind: 'attendance',
        route: { kind: 'section', section: 'Attendance' },
        groupId: 'group-1',
        trainingDate: '2026-06-01',
        rosterView: 'unmarked',
        anchorClientId: 'client-1',
      },
      originEntryKey: 'client-profile:attendance-stale-date',
      returnDepth: 0,
    })

    renderWithProviders(
      <AttendanceWorkspace
        initialReturnContext={initialReturnContext}
        onOpenClient={vi.fn()}
        user={user}
      />,
    )

    await screen.findByTestId('attendance-client-card-client-1')
    expect(getRoster).toHaveBeenCalledWith(
      'group-1',
      '2026-07-12',
      expect.any(AbortSignal),
    )
    expect(
      getRoster.mock.calls.some(([, date]) => date === '2026-06-01'),
    ).toBe(false)
    expect(screen.getByText(/дата.*измен/i)).toBeVisible()
  })

  test('keeps a failed row in the default view and removes it only after exact retry succeeds', async () => {
    saveMarks
      .mockRejectedValueOnce(new Error('Связь прервана'))
      .mockResolvedValueOnce({
        groupId: 'group-1',
        trainingDate: '2026-07-12',
        today: '2026-07-12',
        minTrainingDate: '2026-07-10',
        maxTrainingDate: '2026-07-12',
        attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
      })

    renderWithProviders(<AttendanceWorkspace user={user} />)

    expect(await screen.findByRole('radiogroup', { name: 'Иван Иванов' })).toBeVisible()
    expect(screen.getByTestId('attendance-toolbar')).toHaveClass(
      'attendance-context-controls',
      'crm-context-surface',
    )
    expect(screen.getByTestId('attendance-toolbar')).not.toHaveClass('crm-filter-surface')
    expect(screen.getByText('Отмечено 0 из 1')).toBeVisible()
    const initialCard = screen.getByTestId('attendance-client-card-client-1')
    expect(within(initialCard).getByText('Не отмечено')).toBeVisible()
    expect(within(initialCard).getByText('Был')).toBeVisible()
    expect(within(initialCard).getByText('Не был')).toBeVisible()
    expect(screen.getByLabelText('Дата тренировки')).toHaveAttribute('max', '2026-07-12')
    expect(screen.getByRole('button', { name: 'Следующая дата' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Следующая дата' })).toHaveAttribute('title', 'Будущие даты недоступны')

    fireEvent.click(within(initialCard).getByText('Был'))
    expect(screen.getByText('Отмечено 0 из 1')).toBeVisible()
    expect(await screen.findByText(/Не сохранено: Связь прервана/)).toBeVisible()

    fireEvent.click(screen.getByRole('button', { name: 'Обновить список' }))
    await waitFor(() => expect(getRoster).toHaveBeenCalledTimes(2))
    expect(screen.getByText(/Не сохранено: Связь прервана/)).toBeVisible()
    expect(screen.getByRole('radio', { name: 'Был' })).toBeChecked()

    fireEvent.click(screen.getByRole('button', { name: 'Повторить' }))
    expect(await screen.findByText('Все клиенты отмечены')).toBeVisible()
    expect(saveMarks).toHaveBeenNthCalledWith(2, 'group-1', {
      trainingDate: '2026-07-12',
      attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
    })
    await waitFor(() => expect(getRoster).toHaveBeenCalledTimes(3))
    fireEvent.click(within(screen.getByTestId('attendance-roster-view-control')).getByRole('radio', { name: 'Все' }))
    expect(await screen.findByRole('radiogroup', { name: 'Иван Иванов' })).toBeVisible()
    expect(screen.getByRole('radio', { name: 'Был' })).toBeChecked()
    expect(screen.getByText('Отмечено 1 из 1')).toBeVisible()
  })

  test('keeps the attendance workbench controls in a single compact toolbar', async () => {
    renderWithProviders(<AttendanceWorkspace user={user} />)

    await screen.findByTestId('attendance-client-card-client-1')
    const toolbar = screen.getByTestId('attendance-toolbar')
    const selectedGroupHeading = screen.queryByRole('heading', { name: 'Вечерняя' })
    const groupSelect = screen.getByRole('combobox', { name: 'Группа' })
    const trainingDate = screen.getByLabelText('Дата тренировки')
    const previousDate = screen.getByRole('button', { name: 'Предыдущая дата' })
    const todayButton = screen.getByRole('button', { name: 'Сегодня' })
    const nextDate = screen.getByRole('button', { name: 'Следующая дата' })
    const progress = screen.getByRole('progressbar', { name: 'Отмечено 0 из 1' })
    const viewControl = screen.getByTestId('attendance-roster-view-control')
    const refreshButton = screen.getByRole('button', { name: 'Обновить список' })

    expect(selectedGroupHeading).not.toBeInTheDocument()
    expect(toolbar).toBeVisible()
    expect(groupSelect).toBeVisible()
    expect(trainingDate).toBeVisible()
    expect(previousDate).toBeVisible()
    expect(todayButton).toBeVisible()
    expect(nextDate).toBeVisible()
    expect(progress).toBeVisible()
    expect(viewControl).toBeVisible()
    expect(refreshButton).toBeVisible()

    expect(toolbar).toContainElement(progress)
    expect(toolbar).toContainElement(viewControl)
    expect(toolbar).toContainElement(refreshButton)
    expect(progress).toHaveAttribute('aria-valuenow', '0')
    expect(progress).toHaveAttribute('aria-valuemin', '0')
    expect(progress).toHaveAttribute('aria-valuemax', '1')
  })

  test('reports large progress from the complete confirmed roster', async () => {
    getRoster.mockResolvedValue({
      groupId: 'group-1',
      trainingDate: '2026-07-12',
      today: '2026-07-12',
      minTrainingDate: '2026-07-10',
      maxTrainingDate: '2026-07-12',
      clients: [
        buildClient('client-1', 'Александра Константинопольская-Северная', 'Unmarked'),
        ...Array.from({ length: 122 }, (_, index) =>
          buildClient(`client-${index + 2}`, `Отмеченный клиент ${index + 2}`, 'Present'),
        ),
      ],
    })

    renderWithProviders(<AttendanceWorkspace user={user} />)

    await screen.findByTestId('attendance-client-card-client-1')
    const progress = screen.getByRole('progressbar', { name: 'Отмечено 122 из 123' })
    expect(progress).toHaveAttribute('aria-valuenow', '122')
    expect(progress).toHaveAttribute('aria-valuemax', '123')
    expect(screen.getByText('Отмечено 122 из 123')).toBeVisible()
  })

  test('disables manual refresh while a row save is pending', async () => {
    const pendingSave = createDeferred<Awaited<ReturnType<typeof saveAttendanceMarks>>>()
    saveMarks.mockReturnValueOnce(pendingSave.promise)
    renderWithProviders(<AttendanceWorkspace user={user} />)
    await screen.findByRole('radiogroup', { name: 'Иван Иванов' })

    fireEvent.click(screen.getByText('Был'))

    expect(screen.getByRole('button', { name: 'Обновить список' })).toBeDisabled()
    pendingSave.resolve({
      groupId: 'group-1', trainingDate: '2026-07-12', today: '2026-07-12', minTrainingDate: '2026-07-10', maxTrainingDate: '2026-07-12',
      attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
    })
    await waitFor(() => expect(screen.getByRole('button', { name: 'Обновить список' })).toBeEnabled())
  })

  test('preserves professional/inactive/warning copy in roster rows', async () => {
    getRoster.mockResolvedValue({
      groupId: 'group-1',
      trainingDate: '2026-07-12',
      today: '2026-07-12',
      minTrainingDate: '2026-07-10',
      maxTrainingDate: '2026-07-12',
      clients: [
        {
          id: 'client-pro',
          fullName: 'Профессионал Клиент',
          state: 'Unmarked',
          groups: [],
          photo: null,
          isProfessional: true,
          professionalComment: 'Сборная',
          hasActiveMembership: true,
          membershipWarning: false,
          currentMemberships: [],
        },
        {
          id: 'client-inactive',
          fullName: 'Клиент без статуса',
          state: 'Unmarked',
          groups: [],
          photo: null,
          isProfessional: false,
          professionalComment: null,
          hasActiveMembership: false,
          membershipWarning: false,
          currentMemberships: [],
        },
        {
          id: 'client-warning',
          fullName: 'Клиент с предупреждением',
          state: 'Unmarked',
          groups: [],
          photo: null,
          isProfessional: false,
          professionalComment: null,
          hasActiveMembership: false,
          membershipWarning: true,
          membershipWarningMessage: 'Абонемент просрочен, отметка посещения доступна.',
          currentMemberships: [],
        } as unknown as Awaited<ReturnType<typeof getAttendanceGroupClients>>['clients'][number],
      ],
    })

    renderWithProviders(<AttendanceWorkspace user={user} />)

    const professionalCard = await screen.findByTestId('attendance-client-card-client-pro')
    const inactiveCard = screen.getByTestId('attendance-client-card-client-inactive')
    const warningCard = screen.getByTestId('attendance-client-card-client-warning')

    expect(within(professionalCard).getByText('Профессиональный статус')).toBeVisible()
    expect(within(professionalCard).getByText('Профессионал')).toBeVisible()
    expect(within(inactiveCard).getByText('Нужна проверка статуса абонемента')).toBeVisible()
    expect(within(warningCard).getByText('Есть предупреждение по абонементу')).toBeVisible()
    expect(within(warningCard).getByText('Абонемент просрочен, отметка посещения доступна.')).toBeVisible()
  })

  test('shows groups load errors and retries the existing groups reload path', async () => {
    getGroups
      .mockRejectedValueOnce(new Error('Группы временно недоступны'))
      .mockResolvedValueOnce({
        groups: [{ id: 'group-1', name: 'Вечерняя' }],
        today: '2026-07-12',
        minTrainingDate: '2026-07-10',
        maxTrainingDate: '2026-07-12',
      })

    renderWithProviders(<AttendanceWorkspace user={user} />)

    expect(await screen.findByText('Группы для посещений не загрузились')).toBeVisible()
    expect(screen.getByText('Группы временно недоступны')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Повторить загрузку групп' }))

    await waitFor(() => expect(getGroups).toHaveBeenCalledTimes(2))
    expect(await screen.findByTestId('attendance-toolbar')).toBeVisible()
    expect(screen.getByRole('combobox', { name: 'Группа' })).toBeVisible()
  })

  test('keeps a saved row and exposes stale retry when refresh after save fails', async () => {
    const roster = await getRoster('group-1', '2026-07-12')
    getRoster.mockReset()
    getRoster
      .mockResolvedValueOnce(roster)
      .mockRejectedValueOnce(new Error('Сбой фонового обновления'))
      .mockResolvedValueOnce({
        ...roster,
        clients: roster.clients.map((client) => ({ ...client, state: 'Present' })),
      })

    saveMarks.mockResolvedValue({
      groupId: 'group-1',
      trainingDate: '2026-07-12',
      today: '2026-07-12',
      minTrainingDate: '2026-07-10',
      maxTrainingDate: '2026-07-12',
      attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
    })

    renderWithProviders(<AttendanceWorkspace user={user} />)

    await screen.findByRole('radiogroup', { name: 'Иван Иванов' })
    fireEvent.click(screen.getByText('Был'))

    expect(await screen.findByText('Все клиенты отмечены')).toBeVisible()
    await waitFor(() => expect(getRoster).toHaveBeenCalledTimes(2))
    expect(
      await screen.findByText('Не удалось обновить список после сохранения.'),
    ).toBeVisible()

    fireEvent.click(screen.getByRole('button', { name: 'Показать всех' }))
    expect(await screen.findByRole('radio', { name: 'Был' })).toBeChecked()
    expect(screen.getByText('Сохранено')).toBeVisible()

    fireEvent.click(screen.getByRole('button', { name: 'Повторить обновление списка' }))
    await waitFor(() => expect(getRoster).toHaveBeenCalledTimes(3))
    await waitFor(() =>
      expect(screen.queryByText('Не удалось обновить список после сохранения.')).not.toBeInTheDocument(),
    )
    expect(screen.getByRole('radio', { name: 'Был' })).toBeChecked()
  })

  test('a failed row does not block saving another client', async () => {
    const roster = await getRoster('group-1', '2026-07-12')
    getRoster.mockReset()
    getRoster.mockResolvedValue({
      ...roster,
      clients: [
        roster.clients[0],
        { ...roster.clients[0], id: 'client-2', fullName: 'Анна Петрова' },
      ],
    })
    saveMarks
      .mockRejectedValueOnce(new Error('Ошибка первой строки'))
      .mockResolvedValueOnce({
        groupId: 'group-1', trainingDate: '2026-07-12', today: '2026-07-12', minTrainingDate: '2026-07-10', maxTrainingDate: '2026-07-12',
        attendanceMarks: [{ clientId: 'client-2', state: 'Present' }],
      })
    renderWithProviders(<AttendanceWorkspace user={user} />)
    const first = await screen.findByTestId('attendance-client-card-client-1')
    const second = screen.getByTestId('attendance-client-card-client-2')

    fireEvent.click(within(first).getByRole('radio', { name: 'Был' }))
    expect(await within(first).findByText(/Не сохранено/)).toBeVisible()
    fireEvent.click(within(second).getByRole('radio', { name: 'Был' }))

    await waitFor(() => expect(screen.queryByTestId('attendance-client-card-client-2')).not.toBeInTheDocument())
    expect(within(first).getByText(/Не сохранено/)).toBeVisible()
  })

  test('an older background refresh cannot overwrite a newer saved choice', async () => {
    const olderRefresh = createDeferred<Awaited<ReturnType<typeof getAttendanceGroupClients>>>()
    const initialRoster = await getRoster('group-1', '2026-07-12')
    getRoster.mockReset()
    getRoster
      .mockResolvedValueOnce(initialRoster)
      .mockReturnValueOnce(olderRefresh.promise)
      .mockResolvedValueOnce({
        ...initialRoster,
        clients: initialRoster.clients.map((client) => ({ ...client, state: 'Absent' })),
      })
    saveMarks
      .mockResolvedValueOnce({
        groupId: 'group-1', trainingDate: '2026-07-12', today: '2026-07-12', minTrainingDate: '2026-07-10', maxTrainingDate: '2026-07-12',
        attendanceMarks: [{ clientId: 'client-1', state: 'Present' }],
      })
      .mockResolvedValueOnce({
        groupId: 'group-1', trainingDate: '2026-07-12', today: '2026-07-12', minTrainingDate: '2026-07-10', maxTrainingDate: '2026-07-12',
        attendanceMarks: [{ clientId: 'client-1', state: 'Absent' }],
      })

    renderWithProviders(<AttendanceWorkspace user={user} />)
    await screen.findByRole('radiogroup', { name: 'Иван Иванов' })
    fireEvent.click(screen.getByText('Был'))
    await screen.findByText('Все клиенты отмечены')
    fireEvent.click(within(screen.getByTestId('attendance-roster-view-control')).getByRole('radio', { name: 'Все' }))
    fireEvent.click(screen.getByText('Не был'))
    await waitFor(() => expect(saveMarks).toHaveBeenCalledTimes(2))
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Не был' })).toBeChecked())

    olderRefresh.resolve({
      ...initialRoster,
      clients: initialRoster.clients.map((client) => ({ ...client, state: 'Present' })),
    })

    await waitFor(() => expect(screen.getByRole('radio', { name: 'Не был' })).toBeChecked())
  })

  test('defaults to unmarked clients, shows the complete confirmed roster and resets a client', async () => {
    getRoster.mockResolvedValue({
      groupId: 'group-1', trainingDate: '2026-07-12', today: '2026-07-12', minTrainingDate: '2026-07-10', maxTrainingDate: '2026-07-12',
      clients: [
        buildClient('client-1', 'Иван Иванов', 'Unmarked'),
        buildClient('client-2', 'Анна Петрова', 'Present'),
        buildClient('client-3', 'Петр Сидоров', 'Absent'),
      ],
    })
    saveMarks.mockResolvedValue({
      groupId: 'group-1', trainingDate: '2026-07-12', today: '2026-07-12', minTrainingDate: '2026-07-10', maxTrainingDate: '2026-07-12',
      attendanceMarks: [{ clientId: 'client-2', state: 'Unmarked' }],
    })

    renderWithProviders(<AttendanceWorkspace user={user} />)

    expect(await screen.findByText('Иван Иванов')).toBeVisible()
    expect(screen.queryByText('Анна Петрова')).not.toBeInTheDocument()
    expect(screen.queryByText('Петр Сидоров')).not.toBeInTheDocument()
    expect(screen.getByText('Отмечено 2 из 3')).toBeVisible()
    expect(screen.getByText('Показывать клиентов')).toBeVisible()

    const requestsBeforeSwitch = getRoster.mock.calls.length
    fireEvent.click(within(screen.getByTestId('attendance-roster-view-control')).getByRole('radio', { name: 'Все' }))
    expect(await screen.findByText('Анна Петрова')).toBeVisible()
    expect(screen.getByText('Петр Сидоров')).toBeVisible()
    expect(within(screen.getByTestId('attendance-client-card-client-1')).getByRole('radio', { name: 'Не отмечено' })).toBeChecked()
    expect(within(screen.getByTestId('attendance-client-card-client-2')).getByRole('radio', { name: 'Был' })).toBeChecked()
    expect(within(screen.getByTestId('attendance-client-card-client-3')).getByRole('radio', { name: 'Не был' })).toBeChecked()
    expect(getRoster).toHaveBeenCalledTimes(requestsBeforeSwitch)
    expect(saveMarks).not.toHaveBeenCalled()

    fireEvent.click(within(screen.getByTestId('attendance-client-card-client-2')).getByRole('radio', { name: 'Не отмечено' }))
    await waitFor(() => expect(saveMarks).toHaveBeenCalledWith('group-1', {
      trainingDate: '2026-07-12', attendanceMarks: [{ clientId: 'client-2', state: 'Unmarked' }],
    }))
    expect(within(screen.getByTestId('attendance-client-card-client-2')).getByRole('radio', { name: 'Не отмечено' })).toBeChecked()
    fireEvent.click(within(screen.getByTestId('attendance-roster-view-control')).getByRole('radio', { name: 'Не отмечено' }))
    expect(await screen.findByText('Анна Петрова')).toBeVisible()
  })

  test('distinguishes an empty group from a completed default view and opens all clients', async () => {
    getRoster.mockResolvedValueOnce({
      groupId: 'group-1', trainingDate: '2026-07-12', today: '2026-07-12', minTrainingDate: '2026-07-10', maxTrainingDate: '2026-07-12', clients: [],
    })
    const { unmount } = renderWithProviders(<AttendanceWorkspace user={user} />)
    expect(await screen.findByText('В выбранной группе пока нет клиентов')).toBeVisible()
    expect(screen.queryByText('Все клиенты отмечены')).not.toBeInTheDocument()
    unmount()

    getRoster.mockResolvedValue({
      groupId: 'group-1', trainingDate: '2026-07-12', today: '2026-07-12', minTrainingDate: '2026-07-10', maxTrainingDate: '2026-07-12',
      clients: [buildClient('client-2', 'Анна Петрова', 'Present')],
    })
    renderWithProviders(<AttendanceWorkspace user={user} />)
    expect(await screen.findByText('Все клиенты отмечены')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Показать всех' }))
    expect(await screen.findByText('Анна Петрова')).toBeVisible()
  })

  test('returns to the unmarked view when the training date changes', async () => {
    getGroups.mockResolvedValue({
      groups: [{ id: 'group-1', name: 'Вечерняя' }],
      today: '2026-07-12',
      minTrainingDate: '2026-07-10',
      maxTrainingDate: '2026-07-12',
    })
    getRoster.mockImplementation(async (groupId, trainingDate) => ({
      groupId,
      trainingDate,
      today: '2026-07-12',
      minTrainingDate: '2026-07-10',
      maxTrainingDate: '2026-07-12',
      clients: [
        buildClient('client-1', 'Иван Иванов', 'Unmarked'),
        buildClient('client-2', 'Анна Петрова', 'Present'),
      ],
    }))

    renderWithProviders(<AttendanceWorkspace user={user} />)
    await screen.findByText('Иван Иванов')
    const viewControl = screen.getByTestId('attendance-roster-view-control')
    fireEvent.click(within(viewControl).getByRole('radio', { name: 'Все' }))
    expect(await screen.findByText('Анна Петрова')).toBeVisible()

    fireEvent.change(screen.getByLabelText('Дата тренировки'), { target: { value: '2026-07-11' } })

    await waitFor(() => expect(getRoster).toHaveBeenLastCalledWith('group-1', '2026-07-11', expect.any(AbortSignal)))
    expect(within(viewControl).getByRole('radio', { name: 'Не отмечено' })).toBeChecked()
    expect(screen.queryByText('Анна Петрова')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Дата тренировки')).toHaveValue('2026-07-11')
  })

  test('clears an Administrator roster and reloads groups after attendance scope is revoked', async () => {
    getGroups
      .mockResolvedValueOnce({
        groups: [{ id: 'group-1', name: 'Вечерняя' }],
        today: '2026-07-12',
        minTrainingDate: null,
        maxTrainingDate: '2026-07-12',
      })
      .mockResolvedValueOnce({
        groups: [],
        today: '2026-07-12',
        minTrainingDate: null,
        maxTrainingDate: '2026-07-12',
      })
    saveMarks.mockRejectedValueOnce(
      new ApiError(
        'Доступ к группе запрещен.',
        403,
        {},
        'attendance_group_forbidden',
      ),
    )

    renderWithProviders(<AttendanceWorkspace user={administratorUser} />)

    const card = await screen.findByTestId('attendance-client-card-client-1')
    fireEvent.click(within(card).getByRole('radio', { name: 'Был' }))

    expect(await screen.findByText('Доступ к группе изменился')).toBeVisible()
    await waitFor(() => expect(getGroups).toHaveBeenCalledTimes(2))
    expect(screen.getByText('Нет групп для отметки посещений')).toBeVisible()
    expect(
      screen.getByText('Главный тренер или суперадминистратор назначит группы, после этого они появятся здесь.'),
    ).toBeVisible()
    expect(screen.queryByTestId('attendance-roster')).not.toBeInTheDocument()
  })

  test('treats a bare attendance 403 as revoked scope for current backend compatibility', async () => {
    getGroups
      .mockResolvedValueOnce({
        groups: [{ id: 'group-1', name: 'Вечерняя' }],
        today: '2026-07-12',
        minTrainingDate: null,
        maxTrainingDate: '2026-07-12',
      })
      .mockResolvedValueOnce({
        groups: [],
        today: '2026-07-12',
        minTrainingDate: null,
        maxTrainingDate: '2026-07-12',
      })
    saveMarks.mockRejectedValueOnce(
      new ApiError('Не удалось выполнить запрос.', 403),
    )

    renderWithProviders(<AttendanceWorkspace user={administratorUser} />)

    const card = await screen.findByTestId('attendance-client-card-client-1')
    fireEvent.click(within(card).getByRole('radio', { name: 'Был' }))

    expect(await screen.findByText('Доступ к группе изменился')).toBeVisible()
    await waitFor(() => expect(getGroups).toHaveBeenCalledTimes(2))
    expect(screen.getByText('Нет групп для отметки посещений')).toBeVisible()
  })
})

function buildClient(id: string, fullName: string, state: 'Unmarked' | 'Present' | 'Absent') {
  return {
    id, fullName, state, groups: [], photo: null, isProfessional: false,
    professionalComment: null, hasActiveMembership: true, membershipWarning: false, currentMemberships: [],
  }
}

function createDeferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => { resolve = done })
  return { promise, resolve }
}
