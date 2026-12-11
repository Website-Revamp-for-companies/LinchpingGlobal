'use client';

import { useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

interface ContactFormProps {
  children: ReactNode;
}

export function ContactForm({ children }: ContactFormProps) {
  const pending = useRef(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (pending.current) return;

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const status = form.querySelector<HTMLElement>(
      '[data-form-status]'
    );

    const button = form.querySelector<HTMLButtonElement>(
      'button[type="submit"]'
    );

    const buttonLabel = button?.querySelector<HTMLElement>(
      '.lp-btn__label'
    );

    const originalLabel =
      buttonLabel?.textContent || 'Submit';

    const data = new FormData(form);

    const payload = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      company: String(data.get('company') || ''),
      sector: String(data.get('sector') || ''),
      interest: data.getAll('interest').map(String),
      brief: String(data.get('brief') || ''),
      lp_hp_check: String(data.get('lp_hp_check') || ''),
    };

    pending.current = true;
    setSubmitting(true);

    if (button) button.disabled = true;
    if (buttonLabel) buttonLabel.textContent = 'Sending...';

    if (status) {
      status.textContent = 'Submitting your inquiry...';
      status.dataset.state = 'loading';
    }

    try {
      const response = await fetch('/api/contact/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message ||
          'Unable to submit your inquiry. Please try again.'
        );
      }

      if (status) {
        status.textContent = result.message;
        status.dataset.state = 'success';
      }

      form.querySelectorAll<HTMLDetailsElement>(
        'details[open]'
      ).forEach(details => {
        details.open = false;
      });

    } catch (error) {
      if (status) {
        status.textContent =
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again.';

        status.dataset.state = 'error';
      }
    } finally {
      pending.current = false;
      setSubmitting(false);

      if (button) button.disabled = false;

      if (buttonLabel) {
        buttonLabel.textContent = originalLabel;
      }
    }
  }

  return (
    <form
      className="lp-form"
      onSubmit={handleSubmit}
      aria-busy={submitting}
      method="post"
      action="/api/contact/"
    >
    <div
      className="lp-form__honeypot"
      aria-hidden="true"
      hidden
    >
      <input
        type="text"
        name="lp_hp_check"
        tabIndex={-1}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        data-bwignore="true"
        defaultValue=""
      />
    </div>
      {children}
    </form>
  );
}
