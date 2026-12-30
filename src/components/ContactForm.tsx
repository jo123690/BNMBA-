"use client";

import React, { useId, useRef, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm({
  heading = "Send a Message to the Board",
  defaultTopic = "membership",
}: {
  heading?: string;
  defaultTopic?: "membership" | "events" | "sponsorship" | "general";
}) {
  const headingId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateControl = (
    el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  ) => (!el.checkValidity() ? el.validationMessage || "Please complete this field." : "");

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const el = e.currentTarget;
    if (!el.value && !el.required) return;
    setErrors((prev) => ({ ...prev, [el.name]: validateControl(el) }));
  };

  const handleInput = (
    e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const el = e.currentTarget;
    if (errors[el.name] && el.checkValidity()) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[el.name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const controls = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
        "input, textarea, select"
      )
    );
    const nextErrors: Record<string, string> = {};
    let firstInvalid: HTMLElement | null = null;

    for (const control of controls) {
      const msg = validateControl(control);
      if (msg) {
        nextErrors[control.name] = msg;
        if (!firstInvalid) firstInvalid = control;
      }
    }

    if (firstInvalid) {
      setErrors(nextErrors);
      firstInvalid.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <h2 id={headingId} className="font-serif text-2xl font-medium text-navy-900">
        {heading}
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Questions about corporate membership, event sponsorships, or joining a committee? Reach out
        below.
      </p>

      <div role="status" aria-live="polite" className="mt-6">
        {submitted ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
            <h3 className="mt-3 font-serif text-xl font-medium text-emerald-950">
              Message Sent Successfully
            </h3>
            <p className="mt-1.5 text-sm text-emerald-900">
              Thank you for contacting BNMBA. A member of our Executive Board will respond shortly.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md border border-emerald-700 bg-white px-5 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 cursor-pointer"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby={headingId}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                Full name <span aria-hidden="true" className="text-red-600">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                enterKeyHint="next"
                onBlur={handleBlur}
                onInput={handleInput}
                aria-invalid={errors.name ? "true" : undefined}
                aria-describedby={errors.name ? "contact-name-err" : undefined}
                className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900"
                placeholder="Alex Rivera"
              />
              {errors.name && (
                <p id="contact-name-err" className="mt-1 text-xs font-medium text-red-700">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-slate-800"
                >
                  Work email <span aria-hidden="true" className="text-red-600">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  onBlur={handleBlur}
                  onInput={handleInput}
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={errors.email ? "contact-email-err" : undefined}
                  className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900"
                  placeholder="alex@institution.com"
                />
                {errors.email && (
                  <p id="contact-email-err" className="mt-1 text-xs font-medium text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="mb-1.5 block text-sm font-medium text-slate-800"
                >
                  Institution / Firm
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  enterKeyHint="next"
                  className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900"
                  placeholder="Company name"
                />
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 block text-sm font-medium text-slate-800">
                Inquiry topic
              </legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { value: "membership", label: "Membership" },
                  { value: "events", label: "Events" },
                  { value: "sponsorship", label: "Sponsorship" },
                  { value: "general", label: "General" },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className="flex min-h-[44px] items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 has-[:checked]:border-navy-900 has-[:checked]:bg-sky-tint has-[:checked]:font-semibold has-[:checked]:text-navy-900 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={opt.value}
                      defaultChecked={opt.value === defaultTopic}
                      className="accent-navy-900"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                Message <span aria-hidden="true" className="text-red-600">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                onBlur={handleBlur}
                onInput={handleInput}
                aria-invalid={errors.message ? "true" : undefined}
                aria-describedby={errors.message ? "contact-message-err" : undefined}
                className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900"
                placeholder="How can the BNMBA Board assist your team?"
              />
              {errors.message && (
                <p id="contact-message-err" className="mt-1 text-xs font-medium text-red-700">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-800 sm:w-auto cursor-pointer"
            >
              <Send className="h-4 w-4 text-sky-brand-light" aria-hidden="true" />
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
