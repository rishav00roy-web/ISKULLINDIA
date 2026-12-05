"use client";
import { useEffect, useState } from "react";

const MAP: Record<string, string> = { "#student": "student", "#teacher": "teacher", "#partner": "partner" };

export default function ContactForm() {
  const [who, setWho] = useState("student");
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const sync = () => { if (MAP[location.hash]) setWho(MAP[location.hash]); };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>I am a
        <select name="who" value={who} onChange={(e) => setWho(e.target.value)}>
          <option value="student">Student or parent</option>
          <option value="teacher">Teacher</option>
          <option value="partner">School or partner</option>
          <option value="other">Other</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={4} /></label>
      <button className="btn" type="submit">Send</button>
      {sent && <p className="ok" role="status">Preview only: this form does not send anything yet.</p>}
    </form>
  );
}
