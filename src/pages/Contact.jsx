import { useEffect, useReducer, useRef, useState } from 'react'
import { Notification } from '../components/ui/Notification.jsx'
import { Alert } from '../components/ui/Alert.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

const initialFormState = {
  name: '',
  email: '',
  message: '',
  updates: true,
}

function formReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value }
    case 'RESET':
      return initialFormState
    default:
      return state
  }
}

export function ContactSection() {
  const [formState, dispatch] = useReducer(formReducer, initialFormState)
  const [submitted, setSubmitted] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const resumeLinkRef = useRef(null) // uncontrolled input example
  const nameInputRef = useRef(null)
  const { mode } = useTheme()

  useEffect(() => {
    nameInputRef.current?.focus()
  }, [])

  const handleChange = (field) => (event) => {
    const value = field === 'updates' ? event.target.checked : event.target.value
    dispatch({ type: 'UPDATE_FIELD', field, value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const payload = {
      ...formState,
      portfolioURL: resumeLinkRef.current?.value ?? '',
      theme: mode,
    }
    console.table(payload)
    setSubmitted(true)
    setNotificationOpen(true)
    dispatch({ type: 'RESET' })
  }

  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-20">
      <div className="space-y-6 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Let&apos;s Collaborate</h2>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            Controlled inputs manage state via React, while the optional portfolio URL below is an uncontrolled field
            accessed with a ref.
          </p>
          {submitted ? (
            <Alert
              type="info"
              title="Thank you!"
              message="Your message has been captured. I will follow up from adithya1505.m@gmail.com."
              onClose={() => setSubmitted(false)}
            />
          ) : null}
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-300">
              Name
              <input
                ref={nameInputRef}
                type="text"
                required
                value={formState.name}
                onChange={handleChange('name')}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-normal text-slate-700 shadow-sm focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-300">
              Email
              <input
                type="email"
                required
                value={formState.email}
                onChange={handleChange('email')}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-normal text-slate-700 shadow-sm focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-300">
            Message
            <textarea
              required
              value={formState.message}
              onChange={handleChange('message')}
              rows={4}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-normal text-slate-700 shadow-sm focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
          <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-slate-300 p-4 dark:border-slate-700">
            <label className="flex items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={formState.updates}
                onChange={handleChange('updates')}
                className="h-4 w-4 rounded border-slate-300 text-sky-500 focus:ring-sky-500"
              />
              Keep me posted about new projects
            </label>
            <div className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-300">
              <input
                ref={resumeLinkRef}
                type="url"
                defaultValue="https://linkedin.com/in/adithyam012"
                placeholder="Optional portfolio link"
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-600 shadow-sm focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400">
              By submitting you consent to being contacted at {formState.email || 'your email'}.
            </p>
            <button
              type="submit"
              className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-600"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
      <Notification
        open={notificationOpen}
        type="success"
        message="Message received! I will respond within 24 hours."
        onDismiss={() => setNotificationOpen(false)}
      />
    </section>
  )
}


