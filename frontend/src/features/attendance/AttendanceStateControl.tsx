import type { AttendanceState } from '../../lib/api'
import { attendanceStateLabels } from './attendanceStateLabels'
import './attendanceMarking.css'

type AttendanceStateControlProps = {
  nameId: string
  disabled: boolean
  pending: boolean
  value: AttendanceState
  onChange: (state: AttendanceState) => void
}

const states: AttendanceState[] = ['Unmarked', 'Present', 'Absent']

export function AttendanceStateControl({ nameId, disabled, pending, value, onChange }: AttendanceStateControlProps) {
  return (
    <div aria-labelledby={nameId} className="attendance-state-control" role="radiogroup">
      {states.map((state) => (
        <label className="attendance-state-option" data-checked={state === value || undefined} key={state}>
          <input
            aria-disabled={pending || undefined}
            checked={state === value}
            disabled={disabled || (pending && state !== value)}
            name={nameId}
            onChange={() => { if (!pending && !disabled) onChange(state) }}
            type="radio"
            value={state}
          />
          {attendanceStateLabels[state]}
        </label>
      ))}
    </div>
  )
}
