import { fireEvent, screen, within } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { AttendanceClientRow } from './AttendanceClientRow'
import type { AttendanceClientRowState } from './types'

function buildRow(saveState: AttendanceClientRowState['saveState']): AttendanceClientRowState {
  return {
    client: {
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
    },
    displayedState: 'Unmarked',
    persistedState: 'Unmarked',
    saveState,
    attemptedState: saveState === 'failed' ? 'Present' : null,
    errorMessage: saveState === 'failed' ? 'Не удалось сохранить' : null,
  }
}

describe('AttendanceClientRow profile action', () => {
  test('opens the exact client from their visible name before the status group', () => {
    const onOpenClient = vi.fn()
    renderWithProviders(
      <AttendanceClientRow
        onChange={vi.fn()}
        onOpenClient={onOpenClient}
        onRetry={vi.fn()}
        row={buildRow('idle')}
      />,
    )

    const card = screen.getByTestId('attendance-client-card-client-1')
    const group = within(card).getByRole('radiogroup', { name: 'Иван Иванов' })
    const radios = within(group).getAllByRole('radio')
    expect(radios.every((radio) => radio.matches('input[type="radio"]'))).toBe(true)
    expect(new Set(radios.map((radio) => radio.getAttribute('name'))).size).toBe(1)
    expect(radios[0]).toBeChecked()
    const action = within(card).getByRole('button', {
      name: 'Открыть карточку клиента Иван Иванов',
    })
    const interactive = Array.from(
      card.querySelectorAll<HTMLElement>('button, input, [role="button"], [role="radio"]'),
    )

    expect(action).toHaveTextContent('Иван Иванов')
    expect(interactive.indexOf(action)).toBeLessThan(
      interactive.indexOf(within(group).getByRole('radio', { name: 'Не отмечено' })),
    )
    expect(within(card).getAllByRole('button', { name: /Открыть карточку клиента/ }))
      .toHaveLength(1)
    expect(card).not.toHaveAttribute('role', 'button')

    fireEvent.click(action)
    expect(onOpenClient).toHaveBeenCalledOnce()
    expect(onOpenClient).toHaveBeenCalledWith('client-1')
  })

  test('blocks pending navigation with an accessible reason', () => {
    const onOpenClient = vi.fn()
    renderWithProviders(
      <AttendanceClientRow
        onChange={vi.fn()}
        onOpenClient={onOpenClient}
        onRetry={vi.fn()}
        row={buildRow('pending')}
      />,
    )

    const action = screen.getByRole('button', {
      name: 'Открыть карточку клиента Иван Иванов',
    })
    const reasonId = action.getAttribute('aria-describedby')

    expect(reasonId).toBeTruthy()
    expect(document.getElementById(reasonId!)).toHaveTextContent(
      'Сначала дождитесь сохранения посещения',
    )
    fireEvent.click(action)
    expect(onOpenClient).not.toHaveBeenCalled()
  })

  test('allows opening after a failed save and keeps retry after the action', () => {
    const onOpenClient = vi.fn()
    renderWithProviders(
      <AttendanceClientRow
        onChange={vi.fn()}
        onOpenClient={onOpenClient}
        onRetry={vi.fn()}
        row={buildRow('failed')}
      />,
    )

    const action = screen.getByRole('button', {
      name: 'Открыть карточку клиента Иван Иванов',
    })
    const retry = screen.getByRole('button', { name: /Повторить/ })
    const buttons = Array.from(
      document.querySelectorAll<HTMLElement>('button'),
    )

    expect(buttons.indexOf(action)).toBeLessThan(buttons.indexOf(retry))
    fireEvent.click(action)
    expect(onOpenClient).toHaveBeenCalledWith('client-1')
  })
})

describe('attendance membership warnings', () => {
  const reason = 'У клиента нет текущего абонемента, но отметка посещения доступна.'
  const conflict = 'Найдено несколько подходящих абонементов. Обновите карточку клиента или обратитесь к администратору.'
  const generic = 'Есть предупреждение по абонементу'
  test.each([
    [true, reason, null, reason],
    [true, conflict, null, conflict],
    [true, undefined, null, generic + '. Посещение можно отметить'],
    [true, reason, 'Будущее занятие доступно только для просмотра.', generic],
    [true, reason, 'Отмененное занятие доступно только для просмотра.', generic],
    [true, reason, 'Редактирование посещаемости недоступно.', generic],
    [false, reason, null, null],
  ] as const)('renders one permitted explanation for %j / %j / %j', (flag, message, disabledReason, expected) => {
    const row = buildRow('idle')
    row.client.membershipWarning = flag
    row.client.membershipWarningMessage = message
    row.client.hasActiveMembership = false
    renderWithProviders(
      <AttendanceClientRow disabledReason={disabledReason} onChange={vi.fn()} onRetry={vi.fn()} row={row} />,
    )
    const card = screen.getByTestId('attendance-client-card-client-1')
    expect(within(card).getByText(row.client.fullName)).toBeVisible()
    const warnings = within(card).queryAllByText(/абонемент/i)
    expect(warnings.map(node => node.textContent)).toEqual(expected ? [expected] : [])
    if (disabledReason) {
      expect(within(card).getByText(disabledReason)).toBeVisible()
      expect(within(card).getByRole('radio', { name: 'Был' })).toBeDisabled()
    }
  })
})
