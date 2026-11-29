import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button, Stack, Text } from '@mantine/core'
import { IconCircleCheck, IconUsers, IconUsersGroup } from '@tabler/icons-react'
import {
  ApiError,
  getAttendanceGroupClients,
  getAttendanceGroups,
  getAttendanceLessonClients,
  saveAttendanceMarks,
  saveAttendanceLessonMarks,
  type AttendanceClient,
  type AttendanceGroup,
  type AttendanceRosterResponse,
  type AttendanceState,
  type AuthenticatedUser,
} from '../../lib/api'
import type {
  ClientProfileOriginInput,
  ClientProfileReturnContext,
} from '../clients/clientProfileReturnState'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  PageLayout,
  PageSection,
  TaskToolbarActions,
  TaskToolbarRefreshAction,
} from '../shared/ux'
import { attendanceStateLabels } from './attendanceStateLabels'
import { AttendanceClientRow } from './AttendanceClientRow'
import { AttendanceContextControls } from './AttendanceContextControls'
import { AttendanceProgress } from './AttendanceProgress'
import {
  AttendanceRosterViewControl,
  type AttendanceRosterView,
} from './AttendanceRosterViewControl'
import { AttendanceLessonHeader, type AttendanceLessonContext } from './AttendanceLessonHeader'
import {
  AttendanceLessonContextError,
  getLessonEditDeniedReason,
  isLessonUnavailable,
  matchesLessonRoster,
  readAttendanceLesson,
} from './attendanceLessonContext'
import type { AttendanceClientRowState } from './types'
import { AttendanceTodayWorklist } from './AttendanceTodayWorklist'
import { fe4AttendanceText } from '../../resources/fe-4-attendance'


type AttendanceScreenProps = {
  initialReturnContext?: ClientProfileReturnContext | null
  lessonTarget?: AttendanceLessonTarget | null
  lessonReturnToSchedule?: boolean
  onReturnFromLesson?: () => void
  onOpenClient?: (clientId: string, origin: ClientProfileOriginInput) => void
  onOpenLesson?: (lessonOccurrenceId: string, lessonDate: string) => void
  user: AuthenticatedUser
}

type AttendanceLessonTarget = {
  lessonOccurrenceId: string
  lessonDate: string
}

export function AttendanceScreen({
  initialReturnContext = null,
  lessonTarget = null,
  onOpenClient,
  onOpenLesson,
  onReturnFromLesson,
  lessonReturnToSchedule,
  user,
}: AttendanceScreenProps) {
  if (!lessonTarget) {
    return (
      <PageLayout data-testid="attendance-screen" showHeader={false} title={fe4AttendanceText.attendanceScreen_title_5f43e5f1}>
        <AttendanceTodayWorklist onOpenLesson={onOpenLesson ?? (() => undefined)} />
      </PageLayout>
    )
  }

  return (
    <PageLayout data-testid="attendance-screen" showHeader={false} renderHiddenHeading={false} title={fe4AttendanceText.attendanceScreen_title_5f43e5f1}>
      <AttendanceWorkspace
        initialReturnContext={initialReturnContext}
        lessonTarget={lessonTarget}
        onOpenClient={onOpenClient}
        lessonReturnToSchedule={lessonReturnToSchedule}
        onReturnFromLesson={onReturnFromLesson}
        user={user}
      />
    </PageLayout>
  )
}

type AttendanceWorkspaceProps = Omit<AttendanceScreenProps, 'onOpenLesson'>

export function AttendanceWorkspace(props: AttendanceWorkspaceProps) {
  const target = props.lessonTarget
  const key = target ? `${target.lessonOccurrenceId}:${target.lessonDate}` : 'groups'
  return <AttendanceRosterWorkspace key={key} {...props} />
}

function AttendanceRosterWorkspace({
  initialReturnContext = null,
  lessonTarget = null,
  lessonReturnToSchedule = false,
  onOpenClient,
  onReturnFromLesson,
  user,
}: AttendanceWorkspaceProps) {
  const lessonId = lessonTarget?.lessonOccurrenceId
  const origin = initialReturnContext?.origin
  const restoredLesson = origin?.kind === 'attendance' && origin.route.kind === 'attendanceLesson' &&
    origin.route.lessonOccurrenceId === lessonId && origin.route.lessonDate === lessonTarget?.lessonDate
    ? origin
    : null
  const [lessonContext, setLessonContext] = useState<AttendanceLessonContext>({ status: 'loading' })
  const [groups, setGroups] = useState<AttendanceGroup[]>([])
  const [groupsLoading, setGroupsLoading] = useState(!lessonId)
  const [groupsError, setGroupsError] = useState<string | null>(null)
  const [scopeChangeMessage, setScopeChangeMessage] = useState<string | null>(null)
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)
  const [currentRosterGroupId, setCurrentRosterGroupId] = useState<string | null>(null)
  const [trainingDate, setTrainingDate] = useState(lessonTarget?.lessonDate ?? '')
  const [today, setToday] = useState('')
  const [minTrainingDate, setMinTrainingDate] = useState<string | null>(null)
  const [maxTrainingDate, setMaxTrainingDate] = useState('')
  const [rows, setRows] = useState<Record<string, AttendanceClientRowState>>({})
  const [rosterLoading, setRosterLoading] = useState(false)
  const [rosterLoaded, setRosterLoaded] = useState(false)
  const [rosterError, setRosterError] = useState<string | null>(null)
  const [refreshVersion, setRefreshVersion] = useState(0)
  const [groupsReloadKey, setGroupsReloadKey] = useState(0)
  const [rosterView, setRosterView] = useState<AttendanceRosterView>(restoredLesson?.rosterView ?? 'unmarked')
  const [confirmation, setConfirmation] = useState<{
    clientId: string
    state: AttendanceState
    actionVersion: number
  } | null>(null)
  const editButtonRef = useRef<HTMLButtonElement>(null)
  const keyboardInteraction = useRef(false)
  const focusRequest = useRef<{ kind: 'edit' | 'removed'; clientId: string } | null>(null)
  const [rosterRefreshError, setRosterRefreshError] = useState(false)
  const [rosterEditAction, setRosterEditAction] = useState<AttendanceRosterResponse['canEditAttendance']>()
  const attendanceEditDeniedReason = lessonContext.status === 'ready'
    ? getLessonEditDeniedReason(lessonContext.lesson, { canEditAttendance: rosterEditAction, today })
    : rosterEditAction && !rosterEditAction.allowed ? getAttendanceEditDeniedReason(rosterEditAction.reason) : null
  useEffect(() => {
    if (attendanceEditDeniedReason) setConfirmation(null)
  }, [attendanceEditDeniedReason, confirmation])
  const [returnFocusClientId, setReturnFocusClientId] = useState<string | null>(
    restoredLesson?.anchorClientId ?? null,
  )
  const contextVersionRef = useRef(0)
  const nextActionVersionRef = useRef(0)
  const actionVersionsRef = useRef<Record<string, number>>({})
  const savesDuringReloadRef = useRef<Set<string> | null>(null)
  const contextKeyRef = useRef('')
  const initialReturnContextAppliedRef = useRef(false)

  useEffect(() => () => {
    actionVersionsRef.current = {}
  }, [])

  useEffect(() => {
    if (lessonId) return

    const controller = new AbortController()

    async function loadGroups() {
      setGroupsLoading(true)
      setGroupsError(null)
      try {
        const response = await getAttendanceGroups(controller.signal)
        if (controller.signal.aborted) return
        const restored = getRestoredAttendanceContext(
          initialReturnContextAppliedRef.current ? null : initialReturnContext,
          response.groups,
          response.today,
          response.minTrainingDate,
          response.maxTrainingDate,
        )
        initialReturnContextAppliedRef.current = true

        setGroups(response.groups)
        setToday(response.today)
        setMinTrainingDate(response.minTrainingDate)
        setMaxTrainingDate(response.maxTrainingDate)
        if (restored) {
          setTrainingDate(restored.trainingDate)
          setRosterView(restored.rosterView)
          setScopeChangeMessage(restored.message)
          setReturnFocusClientId(restored.anchorClientId)
          setSelectedGroupId(restored.groupId)
        } else {
          setTrainingDate((currentDate) => currentDate || response.today)
          setSelectedGroupId((current) =>
            current && response.groups.some((group) => group.id === current)
              ? current
              : response.groups[0]?.id ?? null,
          )
        }
      } catch (error) {
        if (controller.signal.aborted) return
        setGroups([])
        setGroupsError(error instanceof Error ? error.message : fe4AttendanceText.attendanceScreen_string_e6a18bf5)
      } finally {
        if (!controller.signal.aborted) setGroupsLoading(false)
      }
    }

    void loadGroups()
    return () => controller.abort()
  }, [groupsReloadKey, initialReturnContext, lessonId])

  useEffect(() => {
    if ((!selectedGroupId && !lessonId) || !trainingDate) {
      setRows({})
      setRosterLoaded(false)
      setRosterError(null)
      setCurrentRosterGroupId(null)
      return
    }

    const controller = new AbortController()
    const contextVersion = ++contextVersionRef.current
    const contextKey = lessonId
      ? `${lessonId}:${trainingDate}`
      : `${selectedGroupId}:${trainingDate}`
    const savedDuringReload = new Set<string>()
    savesDuringReloadRef.current = savedDuringReload
    const isContextChange = contextKeyRef.current !== contextKey
    contextKeyRef.current = contextKey
    if (isContextChange) {
      actionVersionsRef.current = {}
      setConfirmation(null)
      setRows({})
      setRosterLoaded(false)
    }

    async function loadRoster() {
      setRosterLoading(true)
      setRosterError(null)
      if (lessonId) setLessonContext({ status: 'loading' })
      try {
        const result = lessonId
          ? await readAttendanceLesson(lessonId, trainingDate, controller.signal)
          : { lesson: null, roster: await getAttendanceGroupClients(selectedGroupId!, trainingDate, controller.signal) }
        if (controller.signal.aborted || contextVersion !== contextVersionRef.current) return
        if (!result) {
          clearLessonContext('unavailable')
          return
        }
        const { lesson, roster: response } = result
        if (lesson) setLessonContext({ status: 'ready', lesson })
        else setTrainingDate(response.lessonDate ?? response.trainingDate)
        setCurrentRosterGroupId(response.groupId)
        setToday(response.today)
        setMinTrainingDate(response.minTrainingDate)
        setMaxTrainingDate(response.maxTrainingDate)
        setRosterEditAction(response.canEditAttendance)
        setRows((current) =>
          isContextChange
            ? buildRowState(response.clients)
            : mergeManualRefresh(current, response.clients, savedDuringReload),
        )
        setRosterRefreshError(false)
        setRosterLoaded(true)
      } catch (error) {
        if (controller.signal.aborted || contextVersion !== contextVersionRef.current) return
        if (lessonId) {
          if (error instanceof AttendanceLessonContextError) clearLessonContext('error')
          else setLessonContext({ status: 'error' })
          return
        }
        setRows({})
        setRosterLoaded(false)
        if (isAttendanceGroupForbidden(error)) {
          handleScopeChanged()
          return
        }

        setRosterError(error instanceof Error ? error.message : fe4AttendanceText.attendanceScreen_string_72edaa61)
      } finally {
        if (savesDuringReloadRef.current === savedDuringReload) savesDuringReloadRef.current = null
        if (!controller.signal.aborted && contextVersion === contextVersionRef.current) setRosterLoading(false)
      }
    }

    void loadRoster()
    return () => controller.abort()
  }, [lessonId, selectedGroupId, trainingDate, refreshVersion])

  async function saveClientState(clientId: string, attemptedState: AttendanceState) {
    if ((!selectedGroupId && !lessonTarget) || !trainingDate || attendanceEditDeniedReason ||
        (lessonTarget && lessonContext.status !== 'ready')) return
    const contextKey = lessonTarget
      ? `${lessonTarget.lessonOccurrenceId}:${trainingDate}`
      : `${selectedGroupId}:${trainingDate}`
    const actionVersion = ++nextActionVersionRef.current
    actionVersionsRef.current[clientId] = actionVersion
    setConfirmation(null)

    setRows((current) => updateRow(current, clientId, (row) => ({
      ...row,
      displayedState: attemptedState,
      saveState: 'pending',
      attemptedState,
      errorMessage: null,
    })))

    try {
      const response = lessonTarget
        ? await saveAttendanceLessonMarks(lessonTarget.lessonOccurrenceId, {
            lessonDate: trainingDate,
            trainingDate,
            attendanceMarks: [{ clientId, state: attemptedState }],
          })
        : await saveAttendanceMarks(selectedGroupId!, {
            trainingDate,
            attendanceMarks: [{ clientId, state: attemptedState }],
          })
      if (contextKeyRef.current !== contextKey || actionVersionsRef.current[clientId] !== actionVersion) return
      const matchingContext = lessonContext.status === 'ready'
        ? matchesLessonRoster(lessonContext.lesson, response)
        : response.groupId === selectedGroupId && response.trainingDate === trainingDate
      if (!matchingContext) throw new Error(fe4AttendanceText.attendanceScreen_string_04540f1a)
      const authoritativeState = response.attendanceMarks.find((mark) => mark.clientId === clientId)?.state
      if (!authoritativeState) throw new Error(fe4AttendanceText.attendanceScreen_string_04540f1a)
      const focusedCard = document.activeElement?.closest<HTMLElement>('[data-attendance-client]')
      if (keyboardInteraction.current && focusedCard?.dataset.attendanceClient === clientId) {
        focusRequest.current = { kind: 'removed', clientId }
      }
      setConfirmation((previous) => previous && previous.actionVersion > actionVersion
        ? previous
        : { clientId, state: authoritativeState, actionVersion })
      savesDuringReloadRef.current?.add(clientId)
      setMaxTrainingDate(response.maxTrainingDate)
      setToday(response.today)
      setMinTrainingDate(response.minTrainingDate)
      setRows((current) => updateRow(current, clientId, (row) => ({
        ...row,
        displayedState: authoritativeState,
        persistedState: authoritativeState,
        saveState: 'saved',
        attemptedState: null,
        errorMessage: null,
      })))
      void refreshRosterAfterSave(trainingDate, contextKey, clientId, actionVersion)
    } catch (error) {
      if (contextKeyRef.current !== contextKey || actionVersionsRef.current[clientId] !== actionVersion) return
      if (lessonTarget && isLessonUnavailable(error)) {
        clearLessonContext('unavailable')
        return
      }
      if (isAttendanceGroupForbidden(error)) {
        handleScopeChanged()
        return
      }

      setRows((current) => updateRow(current, clientId, (row) => ({
        ...row,
        saveState: 'failed',
        attemptedState,
        errorMessage: error instanceof Error ? error.message : fe4AttendanceText.attendanceScreen_string_ae751111,
      })))
    }
  }

  async function refreshRosterAfterSave(
    date: string,
    contextKey: string,
    clientId: string,
    actionVersion: number,
  ) {
    const readVersion = contextVersionRef.current
    try {
      const response = lessonTarget
        ? await getAttendanceLessonClients(lessonTarget.lessonOccurrenceId, date)
        : await getAttendanceGroupClients(selectedGroupId!, date)
      if (
        contextVersionRef.current !== readVersion ||
        contextKeyRef.current !== contextKey ||
        actionVersionsRef.current[clientId] !== actionVersion
      ) return
      if (lessonContext.status === 'ready') {
        if (!matchesLessonRoster(lessonContext.lesson, response)) {
          clearLessonContext('error')
          return
        }
        setRosterEditAction(response.canEditAttendance)
      }
      setRows((current) => mergeRefreshedRows(current, response.clients))
      setCurrentRosterGroupId(response.groupId)
      setMaxTrainingDate(response.maxTrainingDate)
      setToday(response.today)
      setMinTrainingDate(response.minTrainingDate)
      setRosterRefreshError(false)
    } catch (error) {
      if (
        contextVersionRef.current !== readVersion ||
        contextKeyRef.current !== contextKey ||
        actionVersionsRef.current[clientId] !== actionVersion
      ) return
      if (lessonTarget && isLessonUnavailable(error)) {
        clearLessonContext('unavailable')
        return
      }
      if (!lessonTarget && isAttendanceGroupForbidden(error)) {
        handleScopeChanged()
        return
      }
      setRosterRefreshError(true)
    }
  }

  function changeContext(nextGroupId: string | null, nextDate: string) {
    if (lessonTarget) return

    const nextKey = nextGroupId && nextDate ? `${nextGroupId}:${nextDate}` : ''
    if (nextKey !== contextKeyRef.current) {
      contextKeyRef.current = nextKey
      contextVersionRef.current += 1
      actionVersionsRef.current = {}
      setConfirmation(null)
      setRows({})
      setRosterLoaded(false)
      setCurrentRosterGroupId(null)
      setRosterError(null)
      setRosterView('unmarked')
      setRosterRefreshError(false)
    }
    setSelectedGroupId(nextGroupId)
    setTrainingDate(nextDate)
  }

  function clearLessonContext(status: 'error' | 'unavailable') {
    contextVersionRef.current += 1
    actionVersionsRef.current = {}
    setConfirmation(null)
    setRows({})
    setRosterLoaded(false)
    setRosterLoading(false)
    setRosterRefreshError(false)
    setLessonContext({ status })
  }

  function handleScopeChanged() {
    contextVersionRef.current += 1
    actionVersionsRef.current = {}
    setConfirmation(null)
    setSelectedGroupId(null)
    setCurrentRosterGroupId(null)
    setRows({})
    setRosterLoaded(false)
    setRosterLoading(false)
    setRosterError(null)
    setRosterRefreshError(false)
    setScopeChangeMessage(fe4AttendanceText.attendanceScreen_setScopeChangeMessage_b4b5eb68)
    setGroupsReloadKey((key) => key + 1)
  }

  const selectedGroup = groups.find((group) => group.id === selectedGroupId) ?? null
  const allRows = Object.values(rows)
  const visibleRows = rosterView === 'all'
    ? allRows
    : allRows.filter((row) => row.persistedState === 'Unmarked')
  const confirmedRow = confirmation && !attendanceEditDeniedReason && rosterLoaded
    ? rows[confirmation.clientId]
    : undefined

  useLayoutEffect(() => {
    const request = focusRequest.current
    if (!request) return
    focusRequest.current = null
    const current = selectedAttendanceRadio(request.clientId)
    let target: HTMLElement | null = current
    if (request.kind === 'removed') {
      // A changed filter can keep the original row on screen while the POST is pending.
      if (current || document.activeElement !== document.body) return
      const index = allRows.findIndex((row) => row.client.id === request.clientId)
      const nearby = [...allRows.slice(index + 1), ...allRows.slice(0, index).reverse()]
      const next = nearby.find((row) => row.saveState !== 'pending' && selectedAttendanceRadio(row.client.id))
      target = next ? selectedAttendanceRadio(next.client.id) : editButtonRef.current
    }
    focusMarkTarget(target)
  })

  function editConfirmedMark() {
    if (!confirmedRow) return
    if (rosterView === 'all') {
      focusMarkTarget(selectedAttendanceRadio(confirmedRow.client.id))
    } else {
      focusRequest.current = { kind: 'edit', clientId: confirmedRow.client.id }
      setRosterView('all')
    }
  }

  const markedCount = allRows.filter((row) => row.persistedState !== 'Unmarked').length
  const hasPendingSave = allRows.some((row) => row.saveState === 'pending')
  const refreshRoster = () => setRefreshVersion((current) => current + 1)
  const progressControl = selectedGroup ? (
    <AttendanceProgress compact marked={markedCount} total={allRows.length} />
  ) : undefined
  const rosterViewControl = (
    <AttendanceRosterViewControl compact onChange={setRosterView} value={rosterView} />
  )
  const refreshAction = selectedGroup ? (
    <TaskToolbarActions
      className="attendance-roster-refresh"
      frequentActions={(
        <TaskToolbarRefreshAction
          disabled={hasPendingSave}
          label={fe4AttendanceText.attendanceScreen_label_163a016f}
          loading={rosterLoading && rosterLoaded}
          onClick={refreshRoster}
        />
      )}
    />
  ) : null

  useEffect(() => {
    if (!returnFocusClientId || rosterLoading || !rosterLoaded) {
      return
    }

    const animationFrameId = window.requestAnimationFrame(() => {
      const action = document.querySelector<HTMLElement>(
        `[data-client-profile-action-id="${escapeCssIdentifier(returnFocusClientId)}"]`,
      )
      const fallback =
        document.querySelector<HTMLElement>('[data-testid="attendance-roster-view-control"] input:checked') ??
        document.querySelector<HTMLElement>('[data-testid="attendance-roster-view-control"] input') ??
        document.querySelector<HTMLElement>('[data-testid="attendance-roster"]')

      action?.scrollIntoView({ block: 'center' })
      ;(action ?? fallback)?.focus({ preventScroll: true })
      setReturnFocusClientId(null)
    })

    return () => window.cancelAnimationFrame(animationFrameId)
  }, [returnFocusClientId, rosterLoaded, rosterLoading, visibleRows])

  function openClient(clientId: string) {
    if ((!selectedGroupId && !lessonTarget) || !trainingDate || !onOpenClient) {
      return
    }
    const row = rows[clientId]
    const originGroupId = lessonContext.status === 'ready'
      ? lessonContext.lesson.groupId
      : selectedGroupId ?? currentRosterGroupId ?? row?.client.groups[0]?.id
    if (!originGroupId) {
      return
    }

    onOpenClient(clientId, {
      kind: 'attendance',
      route: lessonTarget
        ? {
            kind: 'attendanceLesson',
            lessonOccurrenceId: lessonTarget.lessonOccurrenceId,
            lessonDate: trainingDate,
          }
        : { kind: 'section', section: 'Attendance' },
      groupId: originGroupId,
      lessonOccurrenceId: lessonTarget?.lessonOccurrenceId,
      lessonDate: lessonTarget ? trainingDate : undefined,
      trainingDate,
      rosterView,
      anchorClientId: clientId,
    })
  }

  return (
    <Stack
      data-testid="attendance-workspace"
      gap="var(--page-section-gap)"
      onKeyDownCapture={() => { keyboardInteraction.current = true }}
      onPointerDownCapture={() => { keyboardInteraction.current = false }}
    >
      {lessonTarget ? (
        <AttendanceLessonHeader
          context={lessonContext}
          onBack={onReturnFromLesson}
          onRetry={refreshRoster}
          returnToSchedule={lessonReturnToSchedule}
        />
      ) : null}
      {groupsError ? (
        <PageSection>
          <ErrorState
            action={<Button onClick={() => setGroupsReloadKey((key) => key + 1)} variant="light">{fe4AttendanceText.attendanceScreen_jsxText_9df82800}</Button>}
            message={groupsError}
            title={fe4AttendanceText.attendanceScreen_title_63e4ed16}
          />
        </PageSection>
      ) : null}
      {scopeChangeMessage ? (
        <PageSection>
          <ErrorState message={fe4AttendanceText.attendanceScreen_message_5530460b} title={scopeChangeMessage} />
        </PageSection>
      ) : null}
      {groupsLoading ? <PageSection><LoadingState label={fe4AttendanceText.attendanceScreen_label_ccdc603e} /></PageSection> : null}
      {!lessonTarget && !groupsLoading && !groupsError && groups.length === 0 ? (
        <PageSection>
          <EmptyState
            description={getEmptyAttendanceDescription(user)}
            icon={<IconUsersGroup size={24} />}
            title={getEmptyAttendanceTitle(user)}
          />
        </PageSection>
      ) : null}

      {!groupsLoading && !groupsError && groups.length > 0 ? (
        <AttendanceContextControls
          groups={groups}
          minTrainingDate={minTrainingDate}
          maxTrainingDate={maxTrainingDate}
          onGroupChange={(groupId) => changeContext(groupId, trainingDate)}
          onTrainingDateChange={(value) => {
            if (
              !value ||
              (
                value <= maxTrainingDate &&
                (!minTrainingDate || value >= minTrainingDate)
              )
            ) {
              changeContext(selectedGroupId, value)
            }
          }}
          progress={progressControl}
          refreshAction={refreshAction}
          rosterViewControl={selectedGroup ? rosterViewControl : undefined}
          selectedGroupId={selectedGroupId}
          trainingDate={trainingDate}
          today={today}
        />
      ) : null}

      {!groupsLoading && !groupsError && (selectedGroup || lessonContext.status === 'ready') ? (
        <PageSection className="attendance-roster-section" variant="plain">
          <Stack gap="lg">
            {attendanceEditDeniedReason ? (
              <Text c="var(--crm-status-neutral-fg)" fw={600} size="sm">
                {attendanceEditDeniedReason}
              </Text>
            ) : null}
            {rosterRefreshError ? (
              <div aria-live="polite" className="attendance-roster-stale">
                <Text fw={600} size="sm">{fe4AttendanceText.attendanceScreen_jsxText_1abc9cf0}</Text>
                <Button onClick={refreshRoster} variant="light">{fe4AttendanceText.attendanceScreen_jsxText_31de5844}</Button>
              </div>
            ) : null}
            {rosterError ? <ErrorState message={rosterError} title={fe4AttendanceText.attendanceScreen_title_d81f487a} /> : null}
            {rosterLoading && !rosterLoaded ? <LoadingState label={fe4AttendanceText.attendanceScreen_label_f63b7eb9} /> : null}
            {lessonContext.status === 'ready' && rosterLoaded && allRows.length > 0 ? rosterViewControl : null}
            <div className={confirmedRow ? 'attendance-confirmation' : 'visually-hidden'}>
              <Text fw={600} role="status">
                {confirmedRow && confirmation
                  ? fe4AttendanceText.confirmedMark(confirmedRow.client.fullName, attendanceStateLabels[confirmation.state])
                  : ''}
              </Text>
              {confirmedRow && (
                <Button onClick={editConfirmedMark} ref={editButtonRef} variant="light">
                  {fe4AttendanceText.editConfirmedMark}
                </Button>
              )}
            </div>
            {!rosterLoading && !rosterError && rosterLoaded && allRows.length === 0 ? (
              <EmptyState description={fe4AttendanceText.attendanceScreen_description_acbeac4d} icon={<IconUsers size={24} />} title={fe4AttendanceText.attendanceScreen_title_59fc779f} />
            ) : null}
            {!rosterLoading && !rosterError && rosterLoaded && allRows.length > 0 && visibleRows.length === 0 && rosterView === 'unmarked' ? (
              <div aria-live="polite">
                <EmptyState
                  action={<Button onClick={() => setRosterView('all')} variant="light">{fe4AttendanceText.attendanceScreen_jsxText_752358df}</Button>}
                  description={fe4AttendanceText.attendanceScreen_description_823cc7d3}
                  icon={<IconCircleCheck size={24} />}
                  title={fe4AttendanceText.attendanceScreen_title_32340c90}
                />
              </div>
            ) : null}
            {rosterLoaded && visibleRows.length > 0 ? (
              <Stack data-testid="attendance-roster" gap="sm">
                {visibleRows.map((row) => (
                  <AttendanceClientRow
                    key={row.client.id}
                    disabledReason={attendanceEditDeniedReason}
                    onChange={(state) => void saveClientState(row.client.id, state)}
                    onOpenClient={onOpenClient ? openClient : undefined}
                    onRetry={() => {
                      if (!row.attemptedState) return
                      if (keyboardInteraction.current) selectedAttendanceRadio(row.client.id)?.focus()
                      void saveClientState(row.client.id, row.attemptedState)
                    }}
                    row={row}
                  />
                ))}
              </Stack>
            ) : null}
          </Stack>
        </PageSection>
      ) : null}
    </Stack>
  )
}

type RestoredAttendanceContext = {
  anchorClientId: string
  groupId: string
  message: string | null
  rosterView: AttendanceRosterView
  trainingDate: string
}

function getRestoredAttendanceContext(
  context: ClientProfileReturnContext | null,
  groups: AttendanceGroup[],
  today: string,
  minTrainingDate: string | null,
  maxTrainingDate: string,
): RestoredAttendanceContext | null {
  if (
    context?.origin.kind !== 'attendance' ||
    context.origin.route.kind !== 'section' ||
    groups.length === 0
  ) {
    return null
  }

  const origin = context.origin
  const groupAllowed = groups.some((group) => group.id === origin.groupId)
  const dateAllowed = isTrainingDateAllowed(
    origin.trainingDate,
    minTrainingDate,
    maxTrainingDate,
  )
  const groupId = groupAllowed ? origin.groupId : groups[0]?.id
  const trainingDate = dateAllowed ? origin.trainingDate : today

  if (!groupId || !trainingDate) {
    return null
  }

  const changedFields = [
    groupAllowed ? null : fe4AttendanceText.attendanceScreen_string_9fedff60,
    dateAllowed ? null : fe4AttendanceText.attendanceScreen_string_78cbcd82,
  ].filter(Boolean)
  const message =
    changedFields.length === 0
      ? null
      : fe4AttendanceText.attendanceScreen_template_97cc5be8(changedFields.join(fe4AttendanceText.attendanceScreen_changedFieldsJoin_21db14e4))

  return {
    anchorClientId: origin.anchorClientId,
    groupId,
    message,
    rosterView: origin.rosterView,
    trainingDate,
  }
}

function isTrainingDateAllowed(
  trainingDate: string,
  minTrainingDate: string | null,
  maxTrainingDate: string,
) {
  return (
    trainingDate <= maxTrainingDate &&
    (!minTrainingDate || trainingDate >= minTrainingDate)
  )
}

function escapeCssIdentifier(value: string) {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value)
  }

  return value.replace(/["\\]/g, '\\$&')
}

function selectedAttendanceRadio(clientId: string) {
  return document.querySelector<HTMLInputElement>(
    `input[name="attendance-client-name-${escapeCssIdentifier(clientId)}"]:checked:enabled`,
  )
}

function focusMarkTarget(target: HTMLElement | null) {
  target?.scrollIntoView({ block: 'center' })
  target?.focus({ preventScroll: true })
}

function buildRowState(clients: AttendanceClient[]): Record<string, AttendanceClientRowState> {
  return Object.fromEntries(clients.map((client) => [client.id, {
    client,
    displayedState: client.state,
    persistedState: client.state,
    saveState: 'idle' as const,
    attemptedState: null,
    errorMessage: null,
  }]))
}

function updateRow(
  rows: Record<string, AttendanceClientRowState>,
  clientId: string,
  update: (row: AttendanceClientRowState) => AttendanceClientRowState,
) {
  const row = rows[clientId]
  return row ? { ...rows, [clientId]: update(row) } : rows
}

function mergeRefreshedRows(
  rows: Record<string, AttendanceClientRowState>,
  clients: AttendanceClient[],
) {
  const refreshed = new Map(clients.map((client) => [client.id, client]))
  return Object.fromEntries(Object.entries(rows).map(([clientId, row]) => {
    const client = refreshed.get(clientId)
    if (!client) return [clientId, row]
    return [clientId, { ...row, client: { ...client, state: row.persistedState } }]
  }))
}

function mergeManualRefresh(
  rows: Record<string, AttendanceClientRowState>,
  clients: AttendanceClient[],
  savedDuringReload: ReadonlySet<string>,
) {
  const next = buildRowState(clients)
  for (const [clientId, row] of Object.entries(rows)) {
    if (row.saveState === 'pending' || row.saveState === 'failed' || savedDuringReload.has(clientId)) {
      const refreshedClient = next[clientId]?.client
      next[clientId] = refreshedClient
        ? { ...row, client: { ...refreshedClient, state: row.persistedState } }
        : row
    }
  }
  return next
}

function getEmptyAttendanceTitle(user: AuthenticatedUser) {
  if (user.role === 'Administrator') {
    return fe4AttendanceText.attendanceScreen_string_aace5a72
  }

  if (user.role === 'Coach') {
    return fe4AttendanceText.attendanceScreen_string_3fab1709
  }

  return fe4AttendanceText.attendanceScreen_string_60cfcc47
}

function getEmptyAttendanceDescription(user: AuthenticatedUser) {
  if (user.role === 'Administrator') {
    return fe4AttendanceText.attendanceScreen_string_11527668
  }

  if (user.role === 'Coach') {
    return fe4AttendanceText.attendanceScreen_string_e7fdd82a
  }

  return fe4AttendanceText.attendanceScreen_string_33b50a40
}

function isAttendanceGroupForbidden(error: unknown) {
  return error instanceof ApiError && error.status === 403
}

function getAttendanceEditDeniedReason(reason: string | null) {
  switch (reason) {
    case 'future-lesson':
    case 'attendance-future-read-only':
      return fe4AttendanceText.attendanceScreen_string_e978a33c
    case 'lesson-cancelled':
      return fe4AttendanceText.attendanceScreen_string_cbea104a
    case 'forbidden':
    case 'attendance-forbidden':
      return fe4AttendanceText.attendanceScreen_string_8558b70f
    default:
      return reason
        ? fe4AttendanceText.attendanceScreen_template_3fdd7a08(reason)
        : fe4AttendanceText.attendanceScreen_string_4f753af9
  }
}
