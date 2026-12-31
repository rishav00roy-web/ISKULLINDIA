"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Teacher pop-up: a small card that slides up bottom-left shortly after the visitor arrives.
 * Not shown on the Enrol pages. Closing it keeps it closed for the rest of the visit (this browser tab).
 */
export function TeacherPopup() {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    try { setClosed(sessionStorage.getItem("teacherPop") === "closed"); } catch {}
    setReady(true);
    const t = window.setTimeout(() => setShow(true), 1500);
    return () => window.clearTimeout(t);
  }, []);
  if (!ready || closed || path?.startsWith("/register")) return null;
  const close = () => { setClosed(true); try { sessionStorage.setItem("teacherPop", "closed"); } catch {} };
  return (
    <aside aria-label="Teacher registration" className={`tpop${show ? " on" : ""}`} {...(!show ? { inert: true, "aria-hidden": true } : {})}>
      <button type="button" className="tpop_x" aria-label="Close" onClick={close}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      <div className="tpop_c">
        <p className="tpop_k">For teachers</p>
        <p className="tpop_h">Teach with <span style={{ whiteSpace: "nowrap" }}>ISKUL India</span></p>
        <p className="tpop_t">Join our teacher network and reach learners across India.</p>
      </div>
      <Link href="/register/teacher/" className="tpop_b" onClick={close}>Register as a Teacher</Link>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="tpop_i" src="/images/teacher-card.webp" alt="" width={188} height={246} loading="lazy" />
    </aside>
  );
}
