import { useState } from 'react'
import './ContactForm.css'

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim()

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!contactEmail) {
      setStatus('error')
      setStatusMessage(
        'The contact form is not configured. Please try again later.',
      )
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const submission = Object.fromEntries(formData.entries())

    setStatus('submitting')
    setStatusMessage('')

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(contactEmail)}`,
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...submission,
            _replyto: submission.email,
            _subject: `Portfolio contact: ${submission.subject}`,
            _template: 'table',
            _url: window.location.href,
          }),
        },
      )
      const result = await response.json()
      const submissionFailed =
        result.success === false || result.success === 'false'

      if (!response.ok || submissionFailed) {
        throw new Error('The contact service rejected the submission.')
      }

      form.reset()
      setStatus('success')
      setStatusMessage(
        'Thanks for reaching out. Your message has been sent successfully.',
      )
    } catch {
      setStatus('error')
      setStatusMessage(
        'Your message could not be sent. Please try again in a moment.',
      )
    }
  }

  const isSubmitting = status === 'submitting'

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__intro">
        <h3 className="contact-form__heading">Start a conversation</h3>
        <p>
          Have a project, opportunity, or question? Send a message and I will
          get back to you as soon as I can.
        </p>
      </div>

      <div className="contact-form__fields">
        <div className="contact-form__field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength="100"
            required
          />
        </div>

        <div className="contact-form__field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength="254"
            required
          />
        </div>

        <div className="contact-form__field contact-form__field--full">
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            maxLength="150"
            required
          />
        </div>

        <div className="contact-form__field contact-form__field--full">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="7"
            maxLength="5000"
            required
          />
        </div>
      </div>

      <div className="contact-form__honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="_honey"
          type="text"
          tabIndex="-1"
          autoComplete="off"
        />
      </div>

      <div className="contact-form__footer">
        <button type="submit" disabled={isSubmitting || !contactEmail}>
          <span>{isSubmitting ? 'Sending message' : 'Send message'}</span>
          <span aria-hidden="true">{isSubmitting ? '…' : '→'}</span>
        </button>

        {!contactEmail && (
          <p
            className="contact-form__status contact-form__status--error"
            role="alert"
          >
            The contact form is not configured. Please try again later.
          </p>
        )}

        {statusMessage && (
          <p
            className={`contact-form__status contact-form__status--${status}`}
            role={status === 'error' ? 'alert' : 'status'}
            aria-live="polite"
          >
            {statusMessage}
          </p>
        )}
      </div>
    </form>
  )
}

export default ContactForm
