import { useEffect, useRef, useState } from 'react'
import { ApiError, importClients, type ClientImportInput, type ClientImportIssue } from '../../lib/api'

export type ImportState =
  | { kind: 'ready'; startFailed?: boolean }
  | { kind: 'pending' | 'unknown'; operationId: string }
  | { kind: 'success'; operationId: string; count: number }
  | { kind: 'error'; operationId: string; message: string; issues: ClientImportIssue[] }
export type NavigationGuard = (action: () => void) => void
export type NavigationGuardRegistration = (guard: NavigationGuard | null) => void

function createOperationId() {
  if (typeof globalThis.crypto?.randomUUID === 'function') return globalThis.crypto.randomUUID()

  // HTTP origins can expose getRandomValues without randomUUID. Keep the API's UUID v4 format.
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16))
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-')
}

export function useClientImport() {
  const [file, setFile] = useState<File | null>(null)
  const [groupName, setGroupName] = useState('')
  const [branchId, setBranchId] = useState<string | null>(null)
  const [state, setState] = useState<ImportState>({ kind: 'ready' })
  const sending = useRef(false)
  const uncertain = state.kind === 'pending' || state.kind === 'unknown'
  const locked = uncertain || state.kind === 'success'
  useEffect(() => {
    if (!uncertain) return
    const beforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = '' }
    window.addEventListener('beforeunload', beforeUnload)
    return () => window.removeEventListener('beforeunload', beforeUnload)
  }, [uncertain])

  async function submit(selectedBranch: string) {
    if (sending.current || locked || !file || !groupName.trim()) return
    let operationId: string
    try {
      operationId = createOperationId()
    } catch {
      setState({ kind: 'ready', startFailed: true })
      return
    }
    sending.current = true
    const input: ClientImportInput = { file, branchId: selectedBranch, groupName, operationId }
    setState({ kind: 'pending', operationId })
    try {
      const result = await importClients(input)
      setState({ kind: 'success', operationId, count: result.createdCount })
    } catch (error) {
      if (error instanceof ApiError && error.status >= 400 && error.status < 500 && error.status !== 408 && (!error.operationId || error.operationId === operationId))
        setState({ kind: 'error', operationId, message: error.message, issues: error.issues })
      else setState({ kind: 'unknown', operationId })
    } finally { sending.current = false }
  }
  return { file, setFile, groupName, setGroupName, branchId, setBranchId, state, uncertain, locked, submit,
    reset: () => { if (!uncertain) { setFile(null); setState({ kind: 'ready' }) } } }
}
