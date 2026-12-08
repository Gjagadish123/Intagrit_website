"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";

import { CONTACT_FORM_URL, EMAIL, WHATSAPP_URL } from "@/lib/contact";
import { withBase } from "@/lib/site";
import { cn } from "@/lib/utils";

/** public/api/contact.php. Hostinger runs it; this site has no Node server. */
const ENDPOINT = withBase("/api/contact.php");

/**
 * Sends a contact enquiry to the Google Apps Script (Sheet + email). Posted as
 * plain URL-encoded fields so the browser makes a "simple" cross-site request
 * with no CORS preflight, which Apps Script cannot answer. Apps Script always
 * replies 200, so success is read from the JSON body, never the status.
 */
async function sendToGoogle(data: FormData) {
  const fields = new URLSearchParams();
  for (const [key, value] of data) {
    if (typeof value === "string") fields.append(key, value);
  }
  fields.set("site", window.location.host);
  return fetch(CONTACT_FORM_URL, { method: "POST", body: fields });
}

/** Keep in step with RESUME_MAX_BYTES and the accepted types in contact.php. */
const RESUME_MAX_BYTES = 5 * 1024 * 1024;
const RESUME_TYPES = /\.(pdf|docx?)$/i;

type Kind = "contact" | "career";
type Field = "name" | "email" | "profile" | "resume" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const FIELD_ORDER: Field[] = ["name", "email", "profile", "resume", "message"];

const COPY = {
  contact: {
    heading: "Send us a message",
    select: "What do you need help with?",
    placeholder: "Select a service",
    other: "Something else",
    message: "Your message",
    messageError: "Please tell us a little more about what you need.",
    submit: "Send message",
    sentTitle: "Thanks, your message is on its way.",
    sentBody: "We'll get back to you soon. If it's urgent, call us or message us on WhatsApp.",
    note: "We use your details only to reply.",
  },
  career: {
    heading: "Apply to IntaGrit",
    message: "Tell us about yourself",
    messageError: "Please tell us a little about yourself.",
    submit: "Send application",
    sentTitle: "Thanks, your application is in.",
    sentBody: "We read every application and will be in touch when there's a role that fits your experience.",
    note: "We use your details only to assess your application.",
  },
} as const;

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-ink transition-colors duration-200 placeholder:text-gray-500 hover:border-gray-400 focus:border-ink focus:outline-2 focus:outline-offset-1 focus:outline-ink aria-[invalid=true]:border-red-600";
const labelClass = "mb-2 block text-[13px] font-medium text-gray-800";

function validate(data: FormData, kind: Kind): Errors {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};
  if (value("name").length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")))
    errors.email = "Please enter a valid email address.";
  if (value("message").length < 10) errors.message = COPY[kind].messageError;

  if (kind === "career") {
    const profile = value("profile");
    if (profile && !/^https?:\/\/\S+\.\S+/i.test(profile))
      errors.profile = "Please enter a full link, starting with https://";
    const resume = data.get("resume");
    if (!(resume instanceof File) || resume.size === 0)
      errors.resume = "Please attach your resume.";
    else if (!RESUME_TYPES.test(resume.name) || resume.size > RESUME_MAX_BYTES)
      errors.resume = "Your resume must be a PDF or Word file under 5 MB.";
  }
  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[13px] text-red-700">
      {message}
    </p>
  );
}

/**
 * The site's one form, in two shapes: a project enquiry on /contact and a job
 * application on /careers (adds a profile link and a resume upload).
 */
export function ContactForm({ options = [], kind = "contact" }: { options?: string[]; kind?: Kind }) {
  const copy = COPY[kind];
  const career = kind === "career";
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const showErrors = (next: Errors) => {
    setErrors(next);
    const first = FIELD_ORDER.find((key) => next[key]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const data = new FormData(e.currentTarget);
    const invalid = validate(data, kind);
    if (Object.keys(invalid).length) return showErrors(invalid);

    setErrors({});
    setStatus("sending");
    data.set("_elapsed", String(Date.now() - startedAt.current));

    try {
      const res =
        !career && CONTACT_FORM_URL
          ? await sendToGoogle(data)
          : await fetch(ENDPOINT, {
              method: "POST",
              body: data,
              headers: { Accept: "application/json" },
            });
      const body = (await res.json().catch(() => null)) as {
        ok?: boolean;
        errors?: Errors;
      } | null;

      if (res.ok && body?.ok) return setStatus("sent");
      if (body?.errors) {
        setStatus("idle");
        return showErrors(body.errors);
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl bg-[#F5F5F5] p-[clamp(24px,3vw,44px)] outline-none"
      >
        <span className="bg-ink grid size-11 place-items-center rounded-full text-white">
          <Check className="size-5" strokeWidth={2.5} />
        </span>
        <h2 className="mt-5 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] font-medium tracking-[-0.02em]">
          {copy.sentTitle}
        </h2>
        <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-gray-700">
          {copy.sentBody}
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      method="post"
      action={ENDPOINT}
      encType="multipart/form-data"
      noValidate
      className="relative rounded-2xl bg-[#F5F5F5] p-[clamp(20px,2.8vw,40px)]"
    >
      <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] font-medium tracking-[-0.02em]">
        {copy.heading}
      </h2>
      <input type="hidden" name="kind" value={kind} />

      <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelClass}>
            Name <span className="text-red-700">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
            className={inputClass}
          />
          <FieldError id="cf-name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="cf-email" className={labelClass}>
            Email <span className="text-red-700">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={190}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
            className={inputClass}
          />
          <FieldError id="cf-email-error" message={errors.email} />
        </div>

        <div>
          <label htmlFor="cf-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            className={inputClass}
          />
        </div>

        {!career && (
          <div>
            <label htmlFor="cf-service" className={labelClass}>
              {COPY.contact.select}
            </label>
            <select id="cf-service" name="service" defaultValue="" className={inputClass}>
              <option value="">{COPY.contact.placeholder}</option>
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
              <option value={COPY.contact.other}>{COPY.contact.other}</option>
            </select>
          </div>
        )}

        {career && (
          <>
            <div>
              <label htmlFor="cf-profile" className={labelClass}>
                LinkedIn or portfolio
              </label>
              <input
                id="cf-profile"
                name="profile"
                type="url"
                inputMode="url"
                placeholder="https://"
                maxLength={300}
                aria-invalid={!!errors.profile}
                aria-describedby={errors.profile ? "cf-profile-error" : undefined}
                className={inputClass}
              />
              <FieldError id="cf-profile-error" message={errors.profile} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cf-resume" className={labelClass}>
                Resume <span className="text-red-700">*</span>
              </label>
              <input
                id="cf-resume"
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                required
                aria-invalid={!!errors.resume}
                aria-describedby={errors.resume ? "cf-resume-error" : "cf-resume-hint"}
                className={cn(
                  inputClass,
                  "cursor-pointer py-2.5 text-[15px] text-gray-700 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#ECECEA] file:px-3.5 file:py-1 file:text-[13px] file:font-medium file:text-ink"
                )}
              />
              {errors.resume ? (
                <FieldError id="cf-resume-error" message={errors.resume} />
              ) : (
                <p id="cf-resume-hint" className="mt-1.5 text-[13px] text-gray-600">
                  PDF or Word, up to 5 MB.
                </p>
              )}
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={labelClass}>
            {copy.message} <span className="text-red-700">*</span>
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            required
            maxLength={5000}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "cf-message-error" : undefined}
            className={cn(inputClass, "resize-y")}
          />
          <FieldError id="cf-message-error" message={errors.message} />
        </div>
      </div>

      {/* Honeypot: invisible to people, irresistible to form bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "failed" && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
          {career ? "Your application could not be sent." : "Your message could not be sent."}{" "}
          Please email{" "}
          <a href={`mailto:${EMAIL}`} className="font-medium underline underline-offset-2">
            {EMAIL}
          </a>{" "}
          or{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-2"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <p className="max-w-[320px] text-[13px] leading-snug text-gray-600">
          {copy.note} See our{" "}
          <a href={withBase("/privacy-policy")} className="hover:text-ink underline underline-offset-2">
            privacy policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={sending}
          className="bg-ink inline-flex cursor-pointer items-center gap-3 rounded-full py-[10px] pr-[10px] pl-6 text-sm font-medium text-white transition-opacity duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? "Sending…" : copy.submit}
          <span className="text-ink grid size-8 place-items-center rounded-full bg-white">
            {sending ? (
              <LoaderCircle className="size-4 animate-spin" strokeWidth={2} />
            ) : (
              <ArrowUpRight className="size-4" strokeWidth={2} />
            )}
          </span>
        </button>
      </div>
    </form>
  );
}
