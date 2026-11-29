import { Badge, Group, Paper, Text, UnstyledButton } from '@mantine/core'
import { buildClientPhotoUrl, type AttendanceState } from '../../lib/api'
import { ClientAvatar } from '../shared/ux'
import { AttendanceSaveStatus } from './AttendanceSaveStatus'
import { AttendanceStateControl } from './AttendanceStateControl'
import type { AttendanceClientRowState } from './types'
import { fe4AttendanceText } from '../../resources/fe-4-attendance'


type AttendanceClientRowProps = {
  row: AttendanceClientRowState
  disabledReason?: string | null
  onChange: (state: AttendanceState) => void
  onOpenClient?: (clientId: string) => void
  onRetry: () => void
}

export function AttendanceClientRow({
  row,
  disabledReason = null,
  onChange,
  onOpenClient,
  onRetry,
}: AttendanceClientRowProps) {
  const { client } = row
  const nameId = `attendance-client-name-${client.id}`
  const pendingReasonId = `attendance-client-profile-pending-${client.id}`
  const photoUrl = client.photo
    ? buildClientPhotoUrl(
        client.id,
        client.photo.uploadedAt ?? client.photo.path ?? 'attendance',
      )
    : null
  const membershipWarning = disabledReason
    ? fe4AttendanceText.attendanceClientRow_string_56e8a553
    : client.membershipWarningMessage || fe4AttendanceText.membershipWarningEditable

  return (
    <Paper
      className="attendance-client-card"
      data-attendance-client={client.id}
      data-testid={`attendance-client-card-${client.id}`}
      radius="lg"
      withBorder
    >
      <div className="attendance-client-row">
        <div className="attendance-client-identity">
          <Group align="center" gap="xs" wrap="nowrap">
            <ClientAvatar
              className="attendance-client-avatar"
              name={client.fullName}
              radius="xl"
              size={48}
              src={photoUrl}
            />
            {onOpenClient ? (
              <UnstyledButton
                aria-label={fe4AttendanceText.attendanceClientRow_template_a4942e1b(client.fullName)}
                aria-describedby={row.saveState === 'pending' ? pendingReasonId : undefined}
                aria-disabled={row.saveState === 'pending'}
                className="attendance-client-profile-action"
                data-client-profile-action-id={client.id}
                onClick={() => {
                  if (row.saveState !== 'pending') onOpenClient(client.id)
                }}
              >
                <span id={nameId}>{client.fullName}</span>
              </UnstyledButton>
            ) : (
              <Text className="attendance-client-name" fw={700} id={nameId}>{client.fullName}</Text>
            )}
          </Group>
          {onOpenClient && row.saveState === 'pending' && (
            <Text className="visually-hidden" id={pendingReasonId}>
              {fe4AttendanceText.attendanceClientRow_jsxText_15d9dcc3}
            </Text>
          )}
          {client.isProfessional && (
            <Group gap="xs">
              <Text c="var(--crm-status-neutral-fg)" size="sm">{fe4AttendanceText.attendanceClientRow_string_81ee659f}</Text>
              <Badge color="blue" variant="light">{fe4AttendanceText.attendanceClientRow_jsxText_76fc7876}</Badge>
            </Group>
          )}
          {client.membershipWarning && (
            <Text c="var(--crm-status-warning-fg)" className="attendance-client-warning">{membershipWarning}</Text>
          )}
        </div>

        <div className="attendance-client-actions">
          <AttendanceStateControl
            nameId={nameId}
            disabled={Boolean(disabledReason)}
            pending={row.saveState === 'pending'}
            onChange={onChange}
            value={row.displayedState}
          />
          {disabledReason ? (
            <Text c="var(--crm-status-neutral-fg)" size="sm">
              {disabledReason}
            </Text>
          ) : null}
          <AttendanceSaveStatus
            errorMessage={row.errorMessage}
            onRetry={onRetry}
            saveState={row.saveState}
          />
        </div>
      </div>
    </Paper>
  )
}
