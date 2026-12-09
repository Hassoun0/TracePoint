import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import * as seed from '../data/mockData.js'
import { nextId } from '../utils/format.js'
import { generateFindings } from '../utils/analysis.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)
const P = 'tracepoint:v1:'
const DEMO_USER = { id: 'u-demo', name: 'Alex Morgan', email: 'demo@tracepoint.example', password: 'Demo1234', createdAt: '2026-09-01T09:00:00Z' }
const DEFAULT_SETTINGS = { theme: 'dark', notifyEmail: true, notifyActivity: true, notifyReports: false }

export function AppProvider({ children }) {
  const [investigations, setInvestigations] = useLocalStorage(P + 'investigations', seed.seedInvestigations)
  const [targets, setTargets] = useLocalStorage(P + 'targets', seed.seedTargets)
  const [evidence, setEvidence] = useLocalStorage(P + 'evidence', seed.seedEvidence)
  const [activities, setActivities] = useLocalStorage(P + 'activities', seed.seedActivities)
  const [reports, setReports] = useLocalStorage(P + 'reports', seed.seedReports)
  const [users, setUsers] = useLocalStorage(P + 'users', [DEMO_USER])
  const [sessionId, setSessionId] = useLocalStorage(P + 'session', null)
  const [settings, setSettings] = useLocalStorage(P + 'settings', DEFAULT_SETTINGS)
  const [toasts, setToasts] = useState([])
  const graph = seed.seedGraph

  const user = users.find((u) => u.id === sessionId) || null

  useEffect(() => { document.documentElement.dataset.theme = settings.theme }, [settings.theme])

  const toast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500)
  }, [])

  const log = useCallback((investigationId, type, description) => {
    setActivities((a) => [{ id: nextId('ACT', a), investigationId, type, description, at: new Date().toISOString() }, ...a])
  }, [setActivities])

  // ---- auth (simulated, frontend only) ----
  const login = (email, password) => {
    const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === password)
    if (!u) return false
    setSessionId(u.id); return true
  }
  const register = ({ name, email, password }) => {
    if (users.some((x) => x.email.toLowerCase() === email.toLowerCase())) return false
    const u = { id: `u-${Date.now()}`, name, email, password, createdAt: new Date().toISOString() }
    setUsers((x) => [...x, u]); setSessionId(u.id); return true
  }
  const logout = () => setSessionId(null)
  const updateProfile = (patch) => setUsers((us) => us.map((u) => (u.id === sessionId ? { ...u, ...patch } : u)))

  // ---- investigations ----
  const addInvestigation = (data) => {
    const inv = { ...data, id: nextId('INV', investigations), createdAt: new Date().toISOString() }
    setInvestigations((l) => [inv, ...l])
    log(inv.id, 'created', `Investigation "${inv.name}" created`)
    toast('Investigation created'); return inv
  }
  const updateInvestigation = (id, patch, silent) => {
    setInvestigations((l) => l.map((i) => (i.id === id ? { ...i, ...patch } : i)))
    if (!silent) toast('Investigation updated')
  }
  const deleteInvestigation = (id) => {
    setInvestigations((l) => l.filter((i) => i.id !== id))
    setTargets((l) => l.filter((t) => t.investigationId !== id))
    setEvidence((l) => l.filter((e) => e.investigationId !== id))
    setReports((l) => l.filter((r) => r.investigationId !== id))
    setActivities((l) => l.filter((a) => a.investigationId !== id))
    toast('Investigation deleted')
  }

  // ---- targets ----
  const addTarget = (investigationId, type, value) => {
    const t = { id: nextId('TGT', targets), investigationId, type, value: value.trim(), addedAt: new Date().toISOString(), analyzed: false, findings: null }
    setTargets((l) => [...l, t]); log(investigationId, 'target', `Target added: ${t.value} (${type})`); toast('Target added')
  }
  const deleteTarget = (id) => { setTargets((l) => l.filter((t) => t.id !== id)); toast('Target removed') }
  const analyzeTarget = (id) => {
    const t = targets.find((x) => x.id === id)
    setTargets((l) => l.map((x) => (x.id === id ? { ...x, analyzed: true, findings: generateFindings(x) } : x)))
    log(t.investigationId, 'analysis', `Simulated analysis completed for ${t.value}`)
    toast('Analysis complete (simulated results)', 'info')
  }

  // ---- evidence ----
  const addEvidence = (data) => {
    const ev = { ...data, id: nextId('EV', evidence), collectedAt: new Date().toISOString() }
    setEvidence((l) => [ev, ...l]); log(ev.investigationId, 'evidence', `Evidence added: ${ev.title}`); toast('Evidence added'); return ev
  }
  const updateEvidence = (id, patch) => {
    const ev = evidence.find((e) => e.id === id)
    setEvidence((l) => l.map((e) => (e.id === id ? { ...e, ...patch } : e)))
    log(ev.investigationId, 'update', `Evidence updated: ${ev.title}`); toast('Evidence updated')
  }
  const deleteEvidence = (id) => { setEvidence((l) => l.filter((e) => e.id !== id)); toast('Evidence deleted') }
  const saveFindingAsEvidence = (targetId, finding) => {
    const t = targets.find((x) => x.id === targetId)
    const ev = addEvidence({ investigationId: t.investigationId, title: finding.title, type: finding.type, source: finding.source, confidence: finding.confidence, notes: finding.detail })
    setTargets((l) => l.map((x) => (x.id === targetId ? { ...x, findings: (x.findings || generateFindings(x)).map((f) => (f.id === finding.id ? { ...f, savedEvidenceId: ev.id } : f)) } : x)))
  }

  // ---- reports ----
  const addReport = ({ investigationId, title }) => {
    const inv = investigations.find((i) => i.id === investigationId)
    const count = evidence.filter((e) => e.investigationId === investigationId).length
    const r = { id: nextId('RPT', reports), investigationId, title, createdAt: new Date().toISOString(), status: 'Draft',
      conclusion: `Based on ${count} collected evidence item(s), the findings for "${inv.name}" are summarized above. All results come from simulated demonstration data and require verification before any real-world use.` }
    setReports((l) => [r, ...l]); log(investigationId, 'report', `Report generated: ${title}`); toast('Report generated'); return r
  }
  const updateReport = (id, patch) => setReports((l) => l.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  const deleteReport = (id) => { setReports((l) => l.filter((r) => r.id !== id)); toast('Report deleted') }

  const resetDemoData = () => {
    setInvestigations(seed.seedInvestigations); setTargets(seed.seedTargets); setEvidence(seed.seedEvidence)
    setActivities(seed.seedActivities); setReports(seed.seedReports); toast('Demo data restored')
  }

  const value = useMemo(() => ({
    investigations, targets, evidence, activities, reports, graph, settings, setSettings, user, toasts, toast,
    login, register, logout, updateProfile,
    addInvestigation, updateInvestigation, deleteInvestigation,
    addTarget, deleteTarget, analyzeTarget,
    addEvidence, updateEvidence, deleteEvidence, saveFindingAsEvidence,
    addReport, updateReport, deleteReport, resetDemoData,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [investigations, targets, evidence, activities, reports, settings, user, toasts, users])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
