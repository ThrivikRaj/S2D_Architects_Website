'use client'

import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { st, step } from '@/lib/motion'

const FIELD =
  'bg-transparent border-b border-outline focus:border-primary outline-none py-gutter-sm font-body text-body-md text-on-surface-elevated'

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    // Enquiry form is not wired to a backend yet — mirrors the original placeholder behaviour.
    setStatus(
      'Online form submission is being set up. Please reach us on WhatsApp (+91 870 244 0192) or email studio@s2darchitects.in and we will respond shortly.',
    )
  }

  return (
    <form
      id="enquiry-form"
      ref={formRef}
      name="enquiry"
      method="POST"
      action="#"
      className="flex flex-col gap-gutter-xl"
      noValidate
      onSubmit={handleSubmit}
      style={step(90)}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl">
        <div className="m-field flex flex-col gap-gutter-xs" data-reveal="up" style={st(0)}>
          <label htmlFor="name" className="font-label text-label-mono uppercase text-on-surface-muted">
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            className={FIELD}
            placeholder="Full name"
          />
        </div>
        <div className="m-field flex flex-col gap-gutter-xs" data-reveal="up" style={st(1)}>
          <label htmlFor="phone" className="font-label text-label-mono uppercase text-on-surface-muted">
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            enterKeyHint="next"
            className={FIELD}
            placeholder="+91 "
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl">
        <div className="m-field flex flex-col gap-gutter-xs" data-reveal="up" style={st(2)}>
          <label htmlFor="email" className="font-label text-label-mono uppercase text-on-surface-muted">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            enterKeyHint="next"
            className={FIELD}
            placeholder="you@example.com"
          />
        </div>
        <div className="m-field flex flex-col gap-gutter-xs" data-reveal="up" style={st(3)}>
          <label htmlFor="project-type" className="font-label text-label-mono uppercase text-on-surface-muted">
            Project Type *
          </label>
          <select id="project-type" name="project_type" required defaultValue="" className={FIELD}>
            <option value="">Select…</option>
            <option>Architecture</option>
            <option>Interior Design</option>
            <option>Planning &amp; Visualization</option>
            <option>Construction &amp; Execution</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div className="m-field flex flex-col gap-gutter-xs" data-reveal="up" style={st(4)}>
        <label htmlFor="message" className="font-label text-label-mono uppercase text-on-surface-muted">
          About Your Project *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={FIELD}
          placeholder="Location, plot size, what you are planning…"
        />
      </div>

      <p
        id="form-status"
        role="status"
        className="font-body text-body-md text-on-surface-elevated border border-outline p-gutter-md"
        style={status ? undefined : { display: 'none' }}
      >
        {status ? <span className="m-note block">{status}</span> : null}
      </p>

      <div data-reveal="up" style={st(5)}>
        <button
          type="submit"
          data-magnetic
          className="m-btn inline-flex items-center gap-gutter-md bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-full font-body text-body-sm transition-colors duration-state-change hover:bg-surface-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          SEND ENQUIRY
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </form>
  )
}
