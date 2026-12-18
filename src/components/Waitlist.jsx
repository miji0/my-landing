import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'kagongspot-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)

    if (stored === null) {
      return { emails: [], hasError: false }
    }

    const parsed = JSON.parse(stored)
    if (
      !Array.isArray(parsed) ||
      parsed.some(
        (email) => typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim()),
      )
    ) {
      return { emails: [], hasError: true }
    }

    return {
      emails: [...new Set(parsed.map((email) => email.trim().toLowerCase()))],
      hasError: false,
    }
  } catch {
    return { emails: [], hasError: true }
  }
}

function Waitlist() {
  const [saved, setSaved] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(
    saved.hasError ? 'storageError' : '',
  )

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setStatus('error')
      return
    }

    const nextEmails = saved.emails.includes(normalizedEmail)
      ? saved.emails
      : [...saved.emails, normalizedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
    } catch {
      setSaved({ ...saved, hasError: true })
      setStatus('storageError')
      return
    }

    setSaved({ emails: nextEmails, hasError: false })
    setStatus('done')
    setEmail('')
  }

  return (
    <section
      aria-labelledby="waitlist-title"
      className="content-section waitlist-section"
      id="waitlist"
    >
      <div className="section-inner">
        <div className="section-heading">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2 id="waitlist-title">{content.waitlist.title}</h2>
          <p className="section-description">{content.waitlist.description}</p>
        </div>
        <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
          <div className="waitlist-field">
            <label htmlFor="waitlist-email">
              {content.waitlist.emailLabel}
            </label>
            <input
              aria-describedby={status ? 'waitlist-feedback' : undefined}
              aria-invalid={status === 'error'}
              autoComplete="email"
              id="waitlist-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder={content.waitlist.emailPlaceholder}
              type="email"
              value={email}
            />
          </div>
          <button className="button button-primary" type="submit">
            {content.waitlist.button}
          </button>
        </form>
        {status && (
          <p
            aria-live="polite"
            className={`waitlist-feedback ${status}`}
            id="waitlist-feedback"
            role={status === 'done' ? 'status' : 'alert'}
          >
            {content.waitlist[status]}
          </p>
        )}
        <p className="waitlist-count">
          {content.waitlist.countLabel} {saved.emails.length}
          {content.waitlist.countSuffix}
        </p>
      </div>
    </section>
  )
}

export default Waitlist
