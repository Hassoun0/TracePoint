import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Logo from '../components/common/Logo.jsx'
import Button from '../components/common/Button.jsx'
import Field from '../components/common/Field.jsx'
import { useApp } from '../context/AppContext.jsx'
import { isEmail } from '../utils/format.js'

export default function Auth({ mode }) {
  const isReg = mode === 'register'
  const { user, login, register, toast } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  if (user) return <Navigate to="/dashboard" replace />

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (isReg && form.name.trim().length < 2) er.name = 'Enter your full name.'
    if (!isEmail(form.email)) er.email = 'Enter a valid email address.'
    if (form.password.length < 8) er.password = 'Use at least 8 characters.'
    if (isReg && form.confirm !== form.password) er.confirm = 'Passwords do not match.'
    setErrors(er)
    if (Object.keys(er).length) return
    if (isReg) {
      if (!register({ name: form.name.trim(), email: form.email.trim(), password: form.password })) return setErrors({ email: 'An account with this email already exists.' })
      toast('Account created. Welcome to TRACEPOINT.')
    } else {
      if (!login(form.email.trim(), form.password)) return setErrors({ password: 'Email or password is incorrect.' })
      toast('Signed in')
    }
    navigate('/dashboard')
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Link to="/"><Logo /></Link>
          <h1 className="mt-10 font-display text-2xl font-semibold">{isReg ? 'Create your account' : 'Sign in to TRACEPOINT'}</h1>
          <p className="mt-1 text-sm text-muted">{isReg ? 'Start organizing investigations in minutes.' : 'Continue to your investigations.'}</p>
          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            {isReg && <Field label="Full name" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />}
            <Field label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
            <Field label="Password" type="password" value={form.password} onChange={set('password')} error={errors.password} autoComplete={isReg ? 'new-password' : 'current-password'} />
            {isReg && <Field label="Confirm password" type="password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} autoComplete="new-password" />}
            <Button type="submit" size="lg" className="w-full">{isReg ? 'Create account' : 'Sign in'}</Button>
          </form>
          {!isReg && (
            <button className="mt-3 w-full rounded-lg border border-dashed border-line px-3 py-2 text-left text-xs text-muted hover:border-primary/60"
              onClick={() => { setForm({ ...form, email: 'demo@tracepoint.example', password: 'Demo1234' }); setErrors({}) }}>
              Demo account: demo@tracepoint.example / Demo1234. Select to fill the form.
            </button>
          )}
          <p className="mt-6 text-sm text-muted">
            {isReg ? 'Already have an account?' : 'New to TRACEPOINT?'}{' '}
            <Link className="font-medium text-primary hover:underline" to={isReg ? '/login' : '/register'}>{isReg ? 'Sign in' : 'Create an account'}</Link>
          </p>
          <p className="mt-6 text-xs text-muted">Frontend demo: accounts are stored in this browser only and are not secure.</p>
        </div>
      </div>
      <div className="relative hidden overflow-hidden border-l border-line bg-sidebar lg:block">
        <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="rgb(var(--line))" strokeWidth="1.5" fill="none">
            <path d="M120 180 L300 300 L470 200 M300 300 L240 520 L430 600 M300 300 L430 440 L430 600" />
          </g>
          {[[120,180,'--primary'],[300,300,'--accent'],[470,200,'--primary'],[240,520,'--accent'],[430,440,'--primary'],[430,600,'--accent']].map(([x,y,c],i)=>(
            <g key={i}><circle cx={x} cy={y} r="22" fill={`rgb(var(${c}) / .15)`} /><circle cx={x} cy={y} r="8" fill={`rgb(var(${c}))`} /></g>
          ))}
        </svg>
        <div className="relative flex h-full items-end p-12">
          <p className="max-w-sm font-display text-xl font-medium leading-snug">Every investigation starts with one question. TRACEPOINT keeps the answers connected.</p>
        </div>
      </div>
    </div>
  )
}
