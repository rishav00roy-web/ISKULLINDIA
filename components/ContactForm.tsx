"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

const MAP: Record<string, string> = { "#student": "student", "#teacher": "teacher", "#partner": "partner" };
type Errors = Record<string, string>;

/** Contact form: checks entries in the browser. It is not connected yet, so it never claims a message was sent or received. */
export default function ContactForm() {
  const [who, setWho] = useState("student");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [tried, setTried] = useState(0);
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
    setErrors(errs);
    if (Object.keys(errs).length) { setTried((n) => n + 1); return; }
    setDone(true);
  }

  if (done) {
    return (
      <div className="thanks" role="status">
        <h3>Messages open soon</h3>
        <p>This form is not switched on yet, so your message has not been sent. Please check back soon: contact details will be published on this page.</p>
        <button className="btn dark" type="button" onClick={() => setDone(false)}>Back to the form</button>
      </div>
    );
  }

  const labels: Record<string, string> = { name: "Name", email: "Email" };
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
      <label>Message<textarea name="message" rows={4} /></label>
      <button className="btn" type="submit">Send</button>
      <p className="small">For a quick reply, call or WhatsApp us using the details on this page. Read how we handle your information in our <Link href="/privacy/">Privacy Policy</Link>.</p>
    </form>
  );
}
