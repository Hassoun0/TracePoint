export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
export const formatDateTime = (iso) =>
  iso ? new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'
export const nextId = (prefix, list) => {
  const max = list.reduce((m, x) => Math.max(m, parseInt(x.id.split('-')[1], 10) || 0), 0)
  return `${prefix}-${String(max + 1).padStart(3, '0')}`
}
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
export const isDomain = (v) => /^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(v)
export const isUrl = (v) => /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(v)
export function validateTarget(type, value) {
  const v = value.trim()
  if (!v) return 'Enter a value for this target.'
  if (type === 'Email' && !isEmail(v)) return 'Enter a valid email address, for example name@mail.example.'
  if (type === 'Domain' && !isDomain(v)) return 'Enter a valid domain, for example site.example.'
  if (type === 'URL' && !isUrl(v)) return 'Enter a full URL starting with http:// or https://.'
  if (type === 'Username' && v.length < 3) return 'Usernames need at least 3 characters.'
  return ''
}
