import { useState, useEffect } from 'react'
import Modal from '../common/Modal.jsx'
import Button from '../common/Button.jsx'
import Field from '../common/Field.jsx'
import { EVIDENCE_TYPES } from '../../data/mockData.js'

export default function EvidenceForm({ open, onClose, onSubmit, investigations }) {
  const blank = { title: '', type: 'Username', source: '', investigationId: '', confidence: 'Medium', notes: '' }
  const [f, setF] = useState(blank); const [err, setErr] = useState({})
  useEffect(() => { if (open) { setF({ ...blank, investigationId: investigations[0]?.id || '' }); setErr({}) } }, [open]) // eslint-disable-line
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.title.trim().length < 3) er.title = 'Title needs at least 3 characters.'
    if (!f.source.trim()) er.source = 'Enter where this evidence came from.'
    if (!f.investigationId) er.investigationId = 'Create an investigation first.'
    setErr(er)
    if (!Object.keys(er).length) onSubmit({ ...f, title: f.title.trim(), source: f.source.trim(), notes: f.notes.trim() })
  }
  return (
    <Modal open={open} onClose={onClose} title="Add evidence"
      footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit" form="ev-form">Add evidence</Button></>}>
      <form id="ev-form" onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Title" value={f.title} onChange={set('title')} error={err.title} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Evidence type" as="select" value={f.type} onChange={set('type')}>{EVIDENCE_TYPES.map((t) => <option key={t}>{t}</option>)}</Field>
          <Field label="Confidence" as="select" value={f.confidence} onChange={set('confidence')}>{['High', 'Medium', 'Low'].map((t) => <option key={t}>{t}</option>)}</Field>
        </div>
        <Field label="Source" value={f.source} onChange={set('source')} error={err.source} placeholder="For example: manual capture" />
        <Field label="Investigation" as="select" value={f.investigationId} onChange={set('investigationId')} error={err.investigationId}>{investigations.map((i) => <option key={i.id} value={i.id}>{i.id} · {i.name}</option>)}</Field>
        <Field label="Notes" as="textarea" rows={3} value={f.notes} onChange={set('notes')} />
      </form>
    </Modal>
  )
}
