"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ENROL, NAV, type NavGroup } from "@/lib/site";

/**
 * Header: hides when scrolling down and returns on scroll up. Enrol is a dropdown on every screen size.
 * Wide screens: five menu names, each a link to its own page, with the pages under it in a dropdown on hover or keyboard focus.
 * Phones and tablets: a full-screen menu that slides down, with a short line under each link.
 */
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [enrol, setEnrol] = useState(false);
  const [shut, setShut] = useState(false);
  const enrolRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(false); setEnrol(false); setHidden(false); }, [path]);

  useEffect(() => {
    if (!enrol) return;
    const away = (e: Event) => { if (!enrolRef.current?.contains(e.target as Node)) setEnrol(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setEnrol(false); enrolRef.current?.querySelector<HTMLElement>("button")?.focus(); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [enrol]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) { setHidden(y > last && y > 160); if (y > last && y > 160) setEnrol(false); last = y; }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    const wide = window.matchMedia("(min-width: 960px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener("change", onWide);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setShut(true); if (open) { setOpen(false); openRef.current?.focus(); } return; }
      if (e.key === "Tab" && open) {
        // keep keyboard focus inside the open menu
        const f = Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a[href],button") ?? []);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); wide.removeEventListener("change", onWide); document.body.style.overflow = ""; };
  }, [open]);

  const here = (href: string) => (path === href || `${path}/` === href ? "page" : undefined);

  // One group of the full-screen menu. Groups without short lines are the small ones, set side by side at the end.
  const group = (g: Pick<NavGroup, "label" | "items">) => (
    <div key={g.label} className={g.label === "Enrol" ? "pg pg_enrol" : "pg"}>
      <h2>{g.label}</h2>
      <ul>{g.items.map((i) => <li key={i.href}><Link href={i.href} aria-current={here(i.href)} onClick={() => { if (here(i.href)) setOpen(false); }}><b>{i.label}</b>{i.desc && <span>{i.desc}</span>}</Link></li>)}</ul>
    </div>
  );
  const isBig = (g: NavGroup) => g.items.some((i) => i.desc);
  // eslint-disable-next-line @next/next/no-img-element
  const logo = <img src="/logo.webp" alt="" width={720} height={479} />;

  return (<>
    <header className={`site${hidden && !open ? " hide" : ""}`}>
      <div className="wrap bar">
        <Link className="logo" href="/" aria-label="ISKUL India home">{logo}</Link>
        <nav className="nav" aria-label="Main">
          <ul>
            {NAV.map((g) => (
              <li key={g.label} className={shut ? "shut" : ""} onPointerEnter={() => setShut(false)} onFocus={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setShut(false); }}>
                <Link className={`nav_g${g.items.some((i) => here(i.href)) ? " cur" : ""}`} href={g.href}>{g.label}</Link>
                <ul className="nav_sub">{g.items.map((i) => <li key={i.href}><Link href={i.href} aria-current={here(i.href)}>{i.label}</Link></li>)}</ul>
              </li>
            ))}
          </ul>
        </nav>
        <div className="enrol" ref={enrolRef} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setEnrol(false); }}>
          <button type="button" className="btn" aria-expanded={enrol} aria-controls="enrol-list" onClick={() => setEnrol((v) => !v)}>
            Enrol <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
          <ul id="enrol-list" className="enrol_pop" hidden={!enrol}>
            {ENROL.map((i) => <li key={i.href}><Link href={i.href} aria-current={here(i.href)} onClick={() => setEnrol(false)}>{i.label}</Link></li>)}
          </ul>
        </div>
        <button ref={openRef} type="button" className="menu" aria-expanded={open} aria-controls="panel" onClick={() => { setEnrol(false); setOpen(true); }}>
          Menu <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
      </div>
    </header>

    <nav id="panel" ref={panelRef} className={`panel${open ? " open" : ""}`} aria-label="Full menu" aria-hidden={!open} {...(!open ? { inert: true } : {})}>
      <div className="wrap panel_top">
        <Link href="/" className="panel_home" onClick={() => setOpen(false)}>Home</Link>
        <button ref={closeRef} type="button" className="menu" onClick={() => { setOpen(false); openRef.current?.focus(); }}>
          Close <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
      </div>
      <div className="wrap panel_b">
        {NAV.filter(isBig).map(group)}
        {group({ label: "Enrol", items: ENROL })}
        <div className="pg_side">{NAV.filter((g) => !isBig(g)).map(group)}</div>
      </div>
    </nav>
  </>);
}
