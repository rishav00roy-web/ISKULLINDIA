"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";

/**
 * Wide screens: five menu names, each a link to its own page, with the pages under it in a dropdown on hover or keyboard focus.
 * Phones and tablets: Enrol stays visible and a Menu button opens the full list.
 */
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [shut, setShut] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const wide = window.matchMedia("(min-width: 960px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener("change", onWide);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setShut(true); if (open) { setOpen(false); btn.current?.focus(); } }
      if (e.key === "Tab" && open) {
        // keep keyboard focus inside the header while the menu covers the page
        const f = Array.from(root.current?.querySelectorAll<HTMLElement>("a[href],button") ?? []).filter((x) => x.offsetParent);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); wide.removeEventListener("change", onWide); document.body.style.overflow = ""; };
  }, [open]);

  const here = (href: string) => (path === href || `${path}/` === href ? "page" : undefined);
  const inGroup = (items: { href: string }[]) => items.some((i) => here(i.href));

  return (
    <header className="site" ref={root}>
      <div className="wrap bar">
        <Link className="logo" href="/" aria-label="ISKUL India home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt="" width={720} height={479} />
        </Link>
        <nav id="menu" className={`nav${open ? " open" : ""}`} aria-label="Main">
          <ul>
            {NAV.map((g) => (
              <li key={g.label} className={shut ? "shut" : ""} onPointerEnter={() => setShut(false)} onFocus={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setShut(false); }}>
                <Link className={`nav_g${inGroup(g.items) ? " cur" : ""}`} href={g.href}>{g.label}</Link>
                <ul className="nav_sub">
                  {g.items.map((i) => <li key={i.href}><Link href={i.href} aria-current={here(i.href)}>{i.label}</Link></li>)}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="btn enrol" href="/register/">Enrol</Link>
        <button ref={btn} type="button" className="menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
