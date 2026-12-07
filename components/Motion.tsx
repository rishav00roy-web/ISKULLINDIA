"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Floating "register" chips (teacher and student), shown after scrolling on larger screens. */
export function EnquireChip() {
  // Visible by default so it still shows if JavaScript fails; once running, it waits until the visitor scrolls.
  const [show, setShow] = useState(true);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const cls = `chip${show ? "" : " late"}`, hide = { tabIndex: show ? 0 : -1, "aria-hidden": !show };
  return (
    <aside aria-label="Quick links" className="chips">
      <Link href="/register/teacher/" className={cls} {...hide}><span className="plusg" aria-hidden="true" />Register as a Teacher</Link>
      <Link href="/register/student/" className={cls} {...hide}><span className="plusg" aria-hidden="true" />Register as a Student</Link>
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
