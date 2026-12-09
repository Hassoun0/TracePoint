import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, FolderSearch, Archive, Network, History, FileText, CheckCircle2, ShieldCheck, Target, Search, Layers } from 'lucide-react'
import Logo from '../components/common/Logo.jsx'
import Button from '../components/common/Button.jsx'
import Field from '../components/common/Field.jsx'
import { isEmail } from '../utils/format.js'

const links = [['Home', '#home'], ['About', '#about'], ['Features', '#features'], ['Contact', '#contact']]
const features = [
  { icon: FolderSearch, title: 'Investigation management', text: 'Keep every case, target and status in one searchable workspace.' },
  { icon: Archive, title: 'Digital evidence collection', text: 'Save findings with source, confidence level and analyst notes.' },
  { icon: Network, title: 'Relationship explorer', text: 'See how usernames, emails, domains and profiles connect.' },
  { icon: History, title: 'Investigation timeline', text: 'Review every action in the order it happened.' },
  { icon: FileText, title: 'Report generation', text: 'Turn a case into a clear report and export it as PDF.' },
]
const steps = [
  ['Create an investigation', 'Name the case and describe what you need to learn.'],
  ['Add a target', 'Enter a username, email address, domain or URL.'],
  ['Analyze simulated findings', 'Run the analysis and review the sample results.'],
  ['Organize evidence', 'Save useful findings and rate your confidence in each.'],
  ['Generate a report', 'Export the overview, evidence and timeline as a PDF.'],
]

function HeroVisual() {
  const rows = [['nightowl_x', 'Username', 'text-primary'], ['n.hale@mailbox.example', 'Email', 'text-accent'], ['nightowl-labs.example', 'Domain', 'text-primary']]
  return (
    <div className="panel overflow-hidden shadow-2xl shadow-primary/10" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-danger/70" /><span className="h-2.5 w-2.5 rounded-full bg-warning/70" /><span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-3 text-xs text-muted">Operation Nightowl</span>
      </div>
      <div className="grid gap-4 p-4 sm:grid-cols-5">
        <div className="space-y-2 sm:col-span-2">
          {rows.map(([v, t, c]) => (
            <div key={v} className="rounded-lg border border-line bg-bg px-3 py-2">
              <div className={`text-xs ${c}`}>{t}</div><div className="truncate text-sm">{v}</div>
            </div>
          ))}
          <div className="rounded-lg border border-success/30 bg-success/10 px-3 py-2 text-xs text-success">3 findings saved as evidence</div>
        </div>
        <svg viewBox="0 0 300 220" className="w-full rounded-lg border border-line bg-bg sm:col-span-3">
          <g stroke="rgb(var(--line))" strokeWidth="1.5"><path d="M50 110 L130 50 L220 70 M50 110 L130 170 M220 70 L250 150 M130 50 L130 170" /></g>
          {[[50,110,'--primary'],[130,50,'--accent'],[220,70,'--primary'],[130,170,'--accent'],[250,150,'--primary']].map(([x,y,c],i)=>(
            <g key={i}><circle cx={x} cy={y} r="14" fill={`rgb(var(${c}) / .18)`} /><circle cx={x} cy={y} r="6" fill={`rgb(var(${c}))`} /></g>
          ))}
        </svg>
      </div>
    </div>
  )
}

function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Enter your name.'
    if (!isEmail(f.email)) er.email = 'Enter a valid email address.'
    if (f.subject.trim().length < 3) er.subject = 'Enter a subject.'
    if (f.message.trim().length < 10) er.message = 'Write at least 10 characters.'
    setErr(er)
    if (!Object.keys(er).length) { setSent(true); setF({ name: '', email: '', subject: '', message: '' }) }
  }
  if (sent) return (
    <div className="panel flex flex-col items-center p-10 text-center">
      <CheckCircle2 className="text-success" size={36} />
      <h3 className="mt-3 font-display text-lg font-semibold">Message sent</h3>
      <p className="mt-1 text-sm text-muted">Thanks for reaching out. This demo form stores nothing, but a real backend will deliver it in a later phase.</p>
      <Button variant="secondary" className="mt-5" onClick={() => setSent(false)}>Send another message</Button>
    </div>
  )
  return (
    <form onSubmit={submit} noValidate className="panel space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" value={f.name} onChange={set('name')} error={err.name} />
        <Field label="Email" type="email" value={f.email} onChange={set('email')} error={err.email} />
      </div>
      <Field label="Subject" value={f.subject} onChange={set('subject')} error={err.subject} />
      <Field label="Message" as="textarea" rows={5} value={f.message} onChange={set('message')} error={err.message} />
      <Button type="submit">Send message</Button>
    </form>
  )
}

export default function Landing() {
  const [open, setOpen] = useState(false)
  return (
    <div id="home">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#home"><Logo /></a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {links.map(([l, h]) => <a key={l} href={h} className="text-sm text-muted transition-colors hover:text-ink">{l}</a>)}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Button as={Link} to="/login" variant="ghost">Sign In</Button>
            <Button as={Link} to="/register">Get Started</Button>
          </div>
          <button className="rounded-lg p-2 text-muted md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        {open && (
          <div className="space-y-1 border-t border-line px-4 py-3 md:hidden">
            {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-line/40">{l}</a>)}
            <div className="flex gap-2 pt-2"><Button as={Link} to="/login" variant="secondary" className="flex-1">Sign In</Button><Button as={Link} to="/register" className="flex-1">Get Started</Button></div>
          </div>
        )}
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">See Beyond the Digital Surface.</h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">TRACEPOINT is an investigation workspace for digital analysts. Organize cases, collect evidence from public sources, map connections between online identities and produce reports you can hand over.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/register" size="lg">Get Started</Button>
            <Button as="a" href="#features" variant="secondary" size="lg">Explore Features</Button>
          </div>
          <p className="mt-6 text-xs text-muted">Phase 1 demo: findings are simulated sample data, not live searches.</p>
        </div>
        <HeroVisual />
      </section>

      <section id="about" className="border-y border-line bg-sidebar">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3">
          <div className="lg:col-span-1"><h2 className="font-display text-3xl font-semibold">Why TRACEPOINT exists</h2></div>
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-2">
            {[[Layers, 'What it does', 'Brings targets, evidence, relationships and reports into one structured case file.'], [Search, 'The problem', 'Investigators often juggle spreadsheets, screenshots and notes, which makes findings hard to verify or share.'], [ShieldCheck, 'Why it matters', 'A traceable, well-documented process makes digital investigations more reliable and easier to defend.']].map(([Icon, t, d]) => (
              <div key={t}><Icon className="text-accent" size={22} /><h3 className="mt-3 font-display text-base font-semibold">{t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">Everything a case needs</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="panel p-5">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary"><Icon size={20} /></div>
              <h3 className="mt-4 font-display text-base font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-sidebar">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">How it works</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="relative rounded-xl border border-line bg-card p-4">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-semibold text-white">{i + 1}</span>
                <h3 className="mt-3 text-sm font-semibold">{t}</h3><p className="mt-1 text-xs leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="font-display text-3xl font-semibold">Contact us</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">Questions about the platform or this university project? Send a message and we will reply.</p>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted"><Target size={16} className="text-accent" />CSCI426: Advanced Web Programming</div>
        </div>
        <div className="lg:col-span-3"><ContactForm /></div>
      </section>

      <footer className="border-t border-line bg-sidebar">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row">
          <Logo />
          <nav className="flex flex-wrap justify-center gap-5" aria-label="Footer">{links.map(([l, h]) => <a key={l} href={h} className="text-sm text-muted hover:text-ink">{l}</a>)}</nav>
          <p className="text-xs text-muted">© 2026 TRACEPOINT. University project. All data is fictional.</p>
        </div>
      </footer>
    </div>
  )
}
