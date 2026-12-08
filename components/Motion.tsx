"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Teacher pop-up: a small card that slides up bottom-left shortly after the visitor arrives.
 * Not shown on the teacher form itself. Closing it keeps it closed for the rest of the visit (this browser tab).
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

/** Horizontal scroll-snap row: title and arrow buttons on one line, hidden scrollbar, drag-to-scroll with a mouse. */
export function Carousel({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => { const el = ref.current; if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 }); };
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, []);
  const by = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth, behavior: "smooth" });
  return (
    <div className="car" role="region" aria-label={title}>
      <div className="car_head">
        <h2>{title}</h2>
        <div className="car_btns">
          <button type="button" onClick={() => by(-1)} disabled={edge.start} aria-label="Previous"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M11 3L5 9l6 6" fill="none" stroke="currentColor" strokeWidth="2"/></svg></button>
          <button type="button" onClick={() => by(1)} disabled={edge.end} aria-label="Next"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M7 3l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2"/></svg></button>
        </div>
      </div>
      <div
        className="car_row" ref={ref} tabIndex={0} onScroll={update}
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
