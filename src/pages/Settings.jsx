import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import Button from '../components/common/Button.jsx'
import Field from '../components/common/Field.jsx'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'
import { isEmail, formatDate } from '../utils/format.js'

function Toggle({ label, desc, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
      <span><span className="block text-sm font-medium">{label}</span><span className="block text-xs text-muted">{desc}</span></span>
      <input type="checkbox" role="switch" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-line transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-primary peer-checked:after:translate-x-5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary" />
    </label>
  )
}

export default function Settings() {
  const { user, updateProfile, settings, setSettings, toast, resetDemoData, investigations, evidence, reports } = useApp()
  const [name, setName] = useState(user.name); const [email, setEmail] = useState(user.email); const [err, setErr] = useState({}); const [confirm, setConfirm] = useState(false)
  const save = (e) => {
    e.preventDefault()
    const er = {}
    if (name.trim().length < 2) er.name = 'Enter your display name.'
    if (!isEmail(email)) er.email = 'Enter a valid email address.'
    setErr(er)
    if (!Object.keys(er).length) { updateProfile({ name: name.trim(), email: email.trim() }); toast('Profile saved') }
  }
  const setPref = (k) => (v) => { setSettings({ ...settings, [k]: v }); toast('Preference saved', 'info') }
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="Settings" description="Manage your profile and preferences." />
      <form onSubmit={save} noValidate className="panel space-y-4 p-5">
        <h2 className="font-display text-base font-semibold">Profile</h2>
        <div className="grid gap-4 sm:grid-cols-2"><Field label="Display name" value={name} onChange={(e) => setName(e.target.value)} error={err.name} /><Field label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={err.email} /></div>
        <Button type="submit">Save changes</Button>
      </form>
      <section className="panel p-5">
        <h2 className="font-display text-base font-semibold">Theme</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:max-w-sm" role="radiogroup" aria-label="Theme">
          {['dark', 'light'].map((t) => (
            <button key={t} role="radio" aria-checked={settings.theme === t} onClick={() => { setSettings({ ...settings, theme: t }); toast(`${t === 'dark' ? 'Dark' : 'Light'} theme applied`, 'info') }}
              className={`rounded-lg border px-4 py-3 text-left text-sm font-medium capitalize transition-colors ${settings.theme === t ? 'border-primary bg-primary/10 text-primary' : 'border-line text-muted hover:border-primary/50'}`}>{t}</button>
          ))}
        </div>
      </section>
      <section className="panel p-5">
        <h2 className="font-display text-base font-semibold">Notifications</h2>
        <div className="divide-y divide-line">
          <Toggle label="Activity alerts" desc="Show recent activity in the notification menu." checked={settings.notifyActivity} onChange={setPref('notifyActivity')} />
          <Toggle label="Email summaries" desc="Weekly summary of investigation progress. Not active in this demo." checked={settings.notifyEmail} onChange={setPref('notifyEmail')} />
          <Toggle label="Report notifications" desc="Notify me when a report is generated. Not active in this demo." checked={settings.notifyReports} onChange={setPref('notifyReports')} />
        </div>
      </section>
      <section className="panel p-5">
        <h2 className="font-display text-base font-semibold">Account information</h2>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          {[['Account ID', user.id], ['Member since', formatDate(user.createdAt)], ['Plan', 'Student demo'], ['Workspace data', `${investigations.length} investigations, ${evidence.length} evidence, ${reports.length} reports`]].map(([k, v]) => <div key={k}><dt className="text-xs text-muted">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="mt-5 border-t border-line pt-4"><Button variant="danger" onClick={() => setConfirm(true)}>Restore demo data</Button><p className="mt-2 text-xs text-muted">Replaces your investigations, evidence and reports with the original fictional samples.</p></div>
      </section>
      <ConfirmDialog open={confirm} title="Restore demo data?" confirmLabel="Restore" message="Your current investigations, targets, evidence, reports and activity will be replaced." onCancel={() => setConfirm(false)} onConfirm={() => { resetDemoData(); setConfirm(false) }} />
    </div>
  )
}
