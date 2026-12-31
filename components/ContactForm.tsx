"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

const MAP: Record<string, string> = { "#student": "student", "#teacher": "teacher", "#partner": "partner" };
type Errors = Record<string, string>;

/** Values the server accepts for "I am" (AGRIKUL repo, app/api/contact/route.ts). */
const WHO: Record<string, string> = { student: "A student or parent", teacher: "A trainer or expert", partner: "An institution", other: "Someone else" };

/** Contact form: the AGRIKUL server emails the message to the support mailbox. Success shows only after the server confirms. */
export default function ContactForm() {
  const [who, setWho] = useState("student");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [tried, setTried] = useState(0);
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState("");
  const sum = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => { if (MAP[location.hash]) setWho(MAP[location.hash]); };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => { if (tried) sum.current?.focus(); }, [tried]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Errors = {};
    if (!String(fd.get("name") ?? "").trim()) errs.name = "Enter your name.";
    const email = String(fd.get("email") ?? "").trim();
    if (!email) errs.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address.";
    const message = String(fd.get("message") ?? "").trim();
    if (!message) errs.message = "Write your message.";
    setErrors(errs);
    if (Object.keys(errs).length) { setTried((n) => n + 1); return; }
    setSending(true); setSendErr("");
    fetch(`${process.env.NEXT_PUBLIC_DEMO_API ?? ""}/api/contact/`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: String(fd.get("name")).trim(), email, who: WHO[who], message: who === "teacher" ? `[Teacher] ${message}` : message }) })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); setDone(true); })
      .catch(() => setSendErr("Your message could not be sent. Please try again in a moment, or call or WhatsApp us."))
      .finally(() => setSending(false));
  }

  if (done) {
    return (
      <div className="thanks" role="status">
        <h3>Message sent</h3>
        <p>Thank you. Our team will reply to the email address you gave.</p>
        <button className="btn ghost" type="button" onClick={() => setDone(false)}>Send another message</button>
      </div>
    );
  }

  const labels: Record<string, string> = { name: "Name", email: "Email", message: "Message" };
  return (
    <form className="form" onSubmit={submit} noValidate aria-label="Contact form">
      {Object.keys(errors).length > 0 && (
        <div className="errsum" role="alert" tabIndex={-1} ref={sum} aria-labelledby="errsum_t">
          <h3 id="errsum_t">There is a problem</h3>
          <ul>{Object.keys(errors).map((k) => (
            <li key={k}><a href={`#f_${k}`} onClick={(ev) => { ev.preventDefault(); document.getElementById(`f_${k}`)?.focus(); }}>{labels[k]}: {errors[k]}</a></li>
          ))}</ul>
        </div>
      )}
      <label>Name
        <input id="f_name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e_name" : undefined} />
        {errors.name && <span className="err" id="e_name">{errors.name}</span>}
      </label>
      <label>Email
        <input id="f_email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "e_email" : undefined} />
        {errors.email && <span className="err" id="e_email">{errors.email}</span>}
      </label>
      <label>I am
        <select name="who" value={who} onChange={(e) => setWho(e.target.value)}>
          <option value="student">A student or parent</option>
          <option value="teacher">A teacher</option>
          <option value="partner">An institution or partner</option>
          <option value="other">Someone else</option>
        </select>
      </label>
      <label>Message
        <textarea id="f_message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e_message" : undefined} />
        {errors.message && <span className="err" id="e_message">{errors.message}</span>}
      </label>
      {sendErr && <p className="err" role="alert">{sendErr}</p>}
      <div><button className="btn" type="submit" disabled={sending}>{sending ? "Sending…" : "Send"}</button></div>
      <p className="small">For a quick reply, call or WhatsApp us using the details on this page. Read how we handle your information in our <Link href="/privacy/">Privacy Policy</Link>.</p>
    </form>
  );
}
