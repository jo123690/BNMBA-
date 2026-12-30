"use client";

import React, { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { X, CheckCircle2, Building2, Calendar } from "lucide-react";
import type { BnmbaEvent } from "@/data/bnmba";

type ModalState =
  | { type: "closed" }
  | { type: "membership" }
  | { type: "event"; event: BnmbaEvent }
  | { type: "sponsor"; tierName: string };

interface ModalContextValue {
  openMembershipModal: () => void;
  openEventModal: (event: BnmbaEvent) => void;
  openSponsorModal: (tierName: string) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal must be used inside ModalProvider");
  }
  return ctx;
}

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [modalState, setModalState] = useState<ModalState>({ type: "closed" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleId = useId();
  const statusId = useId();

  const openDialog = (nextState: ModalState) => {
    setSubmitted(false);
    setErrors({});
    setModalState(nextState);
    requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    });
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setModalState({ type: "closed" });
  };

  // Sync native Esc / light-dismiss close back to React state + Safari closedby fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setModalState({ type: "closed" });
    };
    dialog.addEventListener("close", handleClose);

    // Progressive fallback for browsers without native dialog closedby="any"
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const validateField = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
    if (!el.checkValidity()) {
      return el.validationMessage || "Please enter a valid value.";
    }
    return "";
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const el = e.currentTarget;
    if (!el.value && !el.required) return;
    const msg = validateField(el);
    setErrors((prev) => ({ ...prev, [el.name]: msg }));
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

    const nextErrors: Record<string, string> = {};
    const controls = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
        "input, textarea, select"
      )
    );
    let firstInvalid: HTMLElement | null = null;

    for (const control of controls) {
      const msg = validateField(control);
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

  const heading =
    modalState.type === "membership"
      ? "Corporate Membership Application"
      : modalState.type === "event"
        ? `Register: ${modalState.event.title}`
        : modalState.type === "sponsor"
          ? `Sponsorship Inquiry: ${modalState.tierName}`
          : "BNMBA";

  const subtitle =
    modalState.type === "membership"
      ? "$250 / year — Covers every employee in your organization across Western New York."
      : modalState.type === "event"
        ? `${modalState.event.date} • ${modalState.event.location}`
        : modalState.type === "sponsor"
          ? "Our board sponsorship chair will follow up within one business day with your package invoice and logo specs."
          : "";

  return (
    <ModalContext.Provider
      value={{
        openMembershipModal: () => openDialog({ type: "membership" }),
        openEventModal: (event) => openDialog({ type: "event", event }),
        openSponsorModal: (tierName) => openDialog({ type: "sponsor", tierName }),
        closeModal,
      }}
    >
      {children}

      {/* Native top-layer modal dialog per Modern Web Guidance */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="bnmba-dialog m-auto w-[min(92vw,34rem)] rounded-xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
      >
        <div className="border-b border-slate-200 bg-navy-950 px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-sky-brand-light">
                {modalState.type === "event" ? (
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {modalState.type === "event"
                    ? "BNMBA Event Registration"
                    : modalState.type === "sponsor"
                      ? "BNMBA Sponsorship"
                      : "BNMBA Corporate Membership"}
                </span>
              </div>
              <h1 id={titleId} className="font-serif text-2xl font-medium tracking-tight text-white">
                {heading}
              </h1>
              {subtitle && <p className="mt-1.5 text-sm text-slate-300">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close dialog"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div id={statusId} role="status" aria-live="polite">
            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2
                  className="mx-auto h-12 w-12 text-emerald-600"
                  aria-hidden="true"
                />
                <h2 className="mt-4 font-serif text-2xl font-medium text-navy-900">
                  Request Received
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                  Thank you for connecting with the Buffalo Niagara Mortgage Bankers Association. A
                  board representative will send confirmation and invoice details to your email
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-md bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-800 cursor-pointer"
                >
                  Return to Site
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby={titleId}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="modal-fullname"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Full name <span aria-hidden="true" className="text-red-600">*</span>
                  </label>
                  <input
                    id="modal-fullname"
                    name="fullName"
                    type="text"
                    required
                    autoFocus
                    autoComplete="name"
                    enterKeyHint="next"
                    onBlur={handleBlur}
                    onInput={handleInput}
                    aria-invalid={errors.fullName ? "true" : undefined}
                    aria-describedby={errors.fullName ? "modal-fullname-err" : undefined}
                    className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                    placeholder="Jordan Smith"
                  />
                  {errors.fullName && (
                    <p id="modal-fullname-err" className="mt-1 text-xs font-medium text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-company"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Organization / Company{" "}
                    <span aria-hidden="true" className="text-red-600">*</span>
                  </label>
                  <input
                    id="modal-company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    enterKeyHint="next"
                    onBlur={handleBlur}
                    onInput={handleInput}
                    aria-invalid={errors.company ? "true" : undefined}
                    aria-describedby={errors.company ? "modal-company-err" : undefined}
                    className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                    placeholder="e.g., M&T Bank, Premium Mortgage, KeyBank"
                  />
                  {errors.company && (
                    <p id="modal-company-err" className="mt-1 text-xs font-medium text-red-700">
                      {errors.company}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Work email <span aria-hidden="true" className="text-red-600">*</span>
                    </label>
                    <input
                      id="modal-email"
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
                      aria-describedby={errors.email ? "modal-email-err" : undefined}
                      className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                      placeholder="name@company.com"
                    />
                    {errors.email && (
                      <p id="modal-email-err" className="mt-1 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Phone number
                    </label>
                    <input
                      id="modal-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      enterKeyHint="next"
                      className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                      placeholder="(716) 555-0190"
                    />
                  </div>
                </div>

                {modalState.type === "event" && (
                  <div>
                    <label
                      htmlFor="modal-attendees"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Number of attendees
                    </label>
                    <select
                      id="modal-attendees"
                      name="attendees"
                      defaultValue="1"
                      className="bnmba-input w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900"
                    >
                      <option value="1">1 Attendee</option>
                      <option value="2">2 Attendees</option>
                      <option value="4">4 Attendees (Corporate Foursome / Table)</option>
                      <option value="8">8+ Attendees (Group Registration)</option>
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="modal-notes"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Notes or questions (optional)
                  </label>
                  <textarea
                    id="modal-notes"
                    name="notes"
                    rows={2}
                    className="bnmba-input w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400"
                    placeholder="Billing contact, dietary notes, or sponsorship interest..."
                  />
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-800 cursor-pointer"
                  >
                    {modalState.type === "membership"
                      ? "Submit Membership ($250/yr)"
                      : modalState.type === "event"
                        ? "Confirm Registration"
                        : "Request Sponsorship Info"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </dialog>
    </ModalContext.Provider>
  );
}
