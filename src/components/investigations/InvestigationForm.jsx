import { useState, useEffect } from 'react'
import Modal from '../common/Modal.jsx'
import Button from '../common/Button.jsx'
import Field from '../common/Field.jsx'
import { INVESTIGATION_TYPES, STATUSES } from '../../data/mockData.js'

const blank = { name: '', description: '', type: 'Username', status: 'Active' }

export default function InvestigationForm({ open, onClose, onSubmit, initial }) {
  const [f, setF] = useState(blank)
  const [err, setErr] = useState({})
  useEffect(() => { if (open) { setF(initial ? { name: initial.name, description: initial.description, type: initial.type, status: initial.status } : blank); setErr({}) } }, [open, initial])
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 3) er.name = 'Name needs at least 3 characters.'
    if (f.description.trim().length < 10) er.description = 'Describe the investigation in at least 10 characters.'
    setErr(er)
    if (!Object.keys(er).length) onSubmit({ ...f, name: f.name.trim(), description: f.description.trim() })
  }
  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit investigation' : 'New investigation'}
      footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit" form="inv-form">{initial ? 'Save changes' : 'Create investigation'}</Button></>}>
      <form id="inv-form" onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Name" value={f.name} onChange={set('name')} error={err.name} />
        <Field label="Description" as="textarea" rows={3} value={f.description} onChange={set('description')} error={err.description} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Investigation type" as="select" value={f.type} onChange={set('type')}>{INVESTIGATION_TYPES.map((t) => <option key={t}>{t}</option>)}</Field>
          <Field label="Status" as="select" value={f.status} onChange={set('status')}>{STATUSES.map((t) => <option key={t}>{t}</option>)}</Field>
        </div>
      </form>
    </Modal>
  )
}
