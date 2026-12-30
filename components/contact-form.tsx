"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus("Please complete all required fields.");
      form.reportValidity();
      return;
    }
    setStatus("This form is ready to connect, but no email delivery service is configured yet.");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field-row">
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label>How can we help?<input name="subject" required /></label>
      <label>Message<textarea name="message" rows={7} required /></label>
      <button className="button-primary" type="submit">Send Message</button>
      <p role="status" aria-live="polite" className="form-status">{status}</p>
      <style jsx>{`
        form { display: grid; gap: 22px; }
        .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        label { display: grid; gap: 8px; color: var(--forest); font-size: 12px; font-weight: 800; }
        input, textarea { width: 100%; border: 0; border-bottom: 1px solid var(--taupe); background: transparent; color: var(--forest); padding: 12px 0; resize: vertical; }
        input:focus, textarea:focus { border-bottom-color: var(--forest); outline: none; }
        .form-status { min-height: 20px; color: var(--brown); font-size: 12px; margin: 0; }
        @media (max-width: 620px) { .field-row { grid-template-columns: 1fr; } }
      `}</style>
    </form>
  );
}
