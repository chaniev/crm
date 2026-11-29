import { afterEach, describe, expect, test, vi } from 'vitest'
import {
  getAttendanceGroupClients,
  getAttendanceGroups,
  getAttendanceLessonClients,
  getAttendanceTodayLessons,
  saveAttendanceMarks,
} from './attendance'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('attendance API', () => {
  test('maps valid today lessons and reports malformed rows as a partial result', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({
      today: '2026-09-01',
      items: [
        {
          lessonOccurrenceId: 'lesson-1',
          lessonDate: '2026-09-01',
          groupId: 'group-1',
          groupName: 'Утренняя группа',
          startTime: '08:00',
          endTime: '09:00',
          branchName: 'Центр',
          hallName: 'Основной зал',
          effectiveTrainers: [{
            trainerId: 'trainer-1',
            fullName: 'Алиса Воронова',
            kind: 'Permanent',
          }],
          openAttendance: { allowed: true, reason: null },
          unmarkedClientCount: 7,
        },
        {
          lessonOccurrenceId: 'broken-row',
          lessonDate: '2026-09-01',
          groupId: 'group-2',
          groupName: 'Повреждённая строка',
          startTime: '10:00',
          endTime: '11:00',
          branchName: 'Центр',
          hallName: 'Зал',
          effectiveTrainers: [],
          openAttendance: { allowed: true, reason: null },
        },
      ],
    })))

    await expect(getAttendanceTodayLessons()).resolves.toEqual({
      today: '2026-09-01',
      partial: true,
      items: [{
        lessonOccurrenceId: 'lesson-1',
        lessonDate: '2026-09-01',
        groupId: 'group-1',
        groupName: 'Утренняя группа',
        startTime: '08:00',
        endTime: '09:00',
        branchName: 'Центр',
        hallName: 'Основной зал',
        effectiveTrainers: [{
          trainerId: 'trainer-1',
          fullName: 'Алиса Воронова',
          kind: 'Permanent',
        }],
        openAttendance: { allowed: true, reason: null },
        unmarkedClientCount: 7,
      }],
    })
  })
  test.each([
    {},
    { lessonDate: '2026-07-11' },
    { trainingDate: '2026-07-11', lessonDate: 'invalid' },
    { trainingDate: '2026-07-11', lessonOccurrenceId: 123 },
  ])('rejects a lesson roster with incomplete identity %j', async (identity) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({
      groupId: 'group-1',
      today: '2026-07-12',
      maxTrainingDate: '2026-07-12',
      clients: [],
      ...identity,
    })))

    await expect(getAttendanceLessonClients('lesson-1', '2026-07-11')).rejects.toThrow()
  })

  test('maps authoritative dates and tri-state roster without boolean coercion', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({
      groupId: 'group-1',
      trainingDate: '2026-07-11',
      today: '2026-07-12',
      minTrainingDate: '2026-07-10',
      maxTrainingDate: '2026-07-12',
      clients: [
        { id: 'unmarked', fullName: 'Не отмечен', state: 'Unmarked' },
        { id: 'present', fullName: 'Был', state: 'Present' },
        { id: 'absent', fullName: 'Не был', state: 'Absent' },
      ],
    })))

    const response = await getAttendanceGroupClients(
      'group-1',
      '2026-07-11',
    )

    expect(response.today).toBe('2026-07-12')
    expect(response.minTrainingDate).toBe('2026-07-10')
    expect(response.maxTrainingDate).toBe('2026-07-12')
    expect(response.clients.map((client) => client.state)).toEqual([
      'Unmarked',
      'Present',
      'Absent',
    ])
  })

  test('maps status-free active membership eligibility without paid/unpaid fallback flags', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({
      groupId: 'group-1',
      trainingDate: '2026-07-11',
      today: '2026-07-12',
      minTrainingDate: null,
      maxTrainingDate: '2026-07-12',
      clients: [
        {
          id: 'client-1',
          fullName: 'Иван Иванов',
          state: 'Unmarked',
          hasActiveMembership: true,
          membershipWarning: false,
          currentMemberships: [{
            id: 'membership-1',
            saleId: 'sale-1',
            membershipName: 'Месяц',
            behaviorKind: 'Term',
            purchaseDate: '2026-07-12',
            paymentDate: '2026-07-10',
            expirationDate: '2026-08-11',
            pricingMode: 'Catalog',
            grossAmount: 3000,
            catalogPrice: 3000,
            singleVisitUsed: false,
            coverageKind: 'TargetGroups',
            entitlementState: 'Active',
            targetGroups: [],
          }],
        },
      ],
    })))

    const response = await getAttendanceGroupClients('group-1', '2026-07-11')
    const client = response.clients[0] as unknown as Record<string, unknown>

    expect(client.hasActiveMembership).toBe(true)
    expect(client.membershipWarning).toBe(false)
    expect(client).not.toHaveProperty('hasActivePaidMembership')
    expect(client).not.toHaveProperty('hasUnpaidCurrentMembership')
    const currentMemberships = client.currentMemberships as Array<Record<string, unknown>>
    expect(currentMemberships[0]).not.toHaveProperty('isPaid')
  })

  test.each([
    [{ hasMembershipWarning: true, membershipWarning: 'Причина сервера' }, true, 'Причина сервера'],
    [{ HasMembershipWarning: true, MembershipWarning: 'Причина сервера' }, true, 'Причина сервера'],
    [{ hasMembershipWarning: true, membershipWarning: null }, true, undefined],
    [{ membershipWarning: true, membershipWarningMessage: 'Старая причина' }, true, 'Старая причина'],
    [{ hasWarning: false, warningMessage: 'Старая причина' }, false, 'Старая причина'],
    [{ membershipWarning: true, hasMembershipWarning: false }, false, undefined],
    [{}, false, undefined],
  ] as const)('maps attendance warning fields %j', async (fields, flag, message) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({
      groupId: 'group-1', trainingDate: '2026-07-11', today: '2026-07-12', maxTrainingDate: '2026-07-12',
      clients: [{ id: 'client-1', state: 'Unmarked', ...fields }],
    })))
    const roster = await getAttendanceLessonClients('lesson-1', '2026-07-11')
    expect(roster.clients[0]).toMatchObject({ membershipWarning: flag, membershipWarningMessage: message })
  })

  test('maps groups envelope with backend-owned calendar bounds', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({
      groups: [{ id: 'group-1', name: 'Вечерняя' }],
      today: '2026-07-12',
      minTrainingDate: null,
      maxTrainingDate: '2026-07-12',
    })))

    await expect(getAttendanceGroups()).resolves.toEqual({
      groups: [{ id: 'group-1', name: 'Вечерняя' }],
      today: '2026-07-12',
      minTrainingDate: null,
      maxTrainingDate: '2026-07-12',
    })
  })

  test('posts State and returns the authoritative saved state', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({
      groupId: 'group-1',
      trainingDate: '2026-07-12',
      today: '2026-07-12',
      minTrainingDate: null,
      maxTrainingDate: '2026-07-12',
      attendanceMarks: [{ clientId: 'client-1', state: 'Absent' }],
    }))
    vi.stubGlobal('fetch', fetchMock)

    await expect(saveAttendanceMarks('group-1', {
      trainingDate: '2026-07-12',
      attendanceMarks: [{ clientId: 'client-1', state: 'Absent' }],
    })).resolves.toMatchObject({
      attendanceMarks: [{ clientId: 'client-1', state: 'Absent' }],
    })

    const init = fetchMock.mock.calls[0]?.[1] as RequestInit
    expect(JSON.parse(String(init.body))).toEqual({
      TrainingDate: '2026-07-12',
      AttendanceMarks: [{ ClientId: 'client-1', State: 'Absent' }],
    })
  })
})

function jsonResponse(payload: unknown) {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}
