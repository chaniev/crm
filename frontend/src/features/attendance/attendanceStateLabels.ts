import type { AttendanceState } from '../../lib/api'
import { fe4AttendanceText as text } from '../../resources/fe-4-attendance'

export const attendanceStateLabels = {
  Unmarked: text.attendanceStateControl_label_7c7cca86,
  Present: text.attendanceStateControl_label_ff13de89,
  Absent: text.attendanceStateControl_label_cd2e8ad3,
} satisfies Record<AttendanceState, string>
