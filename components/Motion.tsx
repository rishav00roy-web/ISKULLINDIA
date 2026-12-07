"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Teacher pop-up: a small card that slides up bottom-left once the visitor scrolls.
 * Not shown on the teacher form itself. Closing it keeps it closed for the rest of the visit (this browser tab).
 */
export function EnquireChip() {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    try { setClosed(sessionStorage.getItem("teacherPop") === "closed"); } catch {}
    setReady(true);
    const f = () => setShow(window.scrollY > 600);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  if (!ready || closed || path?.startsWith("/register/teacher")) return null;
  const close = () => { setClosed(true); try { sessionStorage.setItem("teacherPop", "closed"); } catch {} };
  return (
    <aside aria-label="Teacher registration" className={`tpop${show ? " on" : ""}`} {...(!show ? { inert: true, "aria-hidden": true } : {})}>
      <button type="button" className="tpop_x" aria-label="Close" onClick={close}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      <div className="tpop_c">
        <p className="tpop_k">For teachers</p>
        <p className="tpop_h">Teach with <span style={{ whiteSpace: "nowrap" }}>ISKUL INDIA</span></p>
        <p className="tpop_t">Join our teacher network and reach learners across India.</p>
      </div>
      <Link href="/register/teacher/" className="tpop_b" onClick={close}>Register as a Teacher</Link>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="tpop_i" src="/images/teacher-popup.webp" alt="" width={320} height={320} loading="lazy" />
    </aside>
  );
}

/** Horizontal scroll-snap row with arrow buttons and drag-to-scroll. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const by = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.7), behavior: "smooth" });
  return (
    <div className="car" role="region" aria-label={label}>
      <div className="car_btns">
        <button onClick={() => by(-1)} aria-label="Scroll left"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M11 3L5 9l6 6" fill="none" stroke="currentColor" strokeWidth="2"/></svg></button>
        <button onClick={() => by(1)} aria-label="Scroll right"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M7 3l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2"/></svg></button>
      </div>
      <div
        className="car_row" ref={ref} tabIndex={0}
        onPointerDown={(e) => { if (e.pointerType !== "mouse") return; drag.current = { down: true, x: e.clientX, left: ref.current!.scrollLeft, moved: false }; }}
        onPointerMove={(e) => { const d = drag.current; if (!d.down) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true; ref.current!.scrollLeft = d.left - dx; }}
        onPointerUp={() => { drag.current.down = false; }}
        onPointerLeave={() => { drag.current.down = false; }}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
      >
        {children}
      </div>
    </div>
  );
}
