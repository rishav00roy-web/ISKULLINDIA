import Link from "next/link";
import type { ReactNode } from "react";

export function Section({ title, eyebrow, intro, alt, id, children }: { title: string; eyebrow?: string; intro?: string; alt?: boolean; id?: string; children?: ReactNode }) {
  return (
    <section className={`sec${alt ? " alt" : ""}`} id={id}>
      <div className="wrap">
        {eyebrow && <p className="eyebrow-s">{eyebrow}</p>}
        <h2>{title}</h2>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function Cards({ items, small }: { items: [string, string][]; small?: boolean }) {
  return (
    <div className={`grid${small ? " g3" : ""}`}>
      {items.map(([t, d]) => (
        <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>
      ))}
    </div>
  );
}

export function Teasers({ items }: { items: { href: string; title: string; text: string }[] }) {
  return (
    <div className="grid">
      {items.map((i) => (
        <Link className="card link" href={i.href} key={i.href}>
          <h3>{i.title}</h3><p>{i.text}</p><span className="plus">Learn more</span>
        </Link>
      ))}
    </div>
  );
}

export function Ticks({ items }: { items: ReactNode[] }) {
  return <ul className="ticks">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

export function Notice({ title, green, children }: { title: string; green?: boolean; children: ReactNode }) {
  return <aside className={`notice${green ? " green" : ""}`}><h3>{title}</h3><p>{children}</p></aside>;
}

export const AgriNote = () => (
  <Notice title="Student participation" green>
    Student participation in agriculture activities is <b>voluntary, educational, age-appropriate and supervised</b>, and follows all applicable child labour laws. Activities are for learning, never for commercial labour.
  </Notice>
);

export function Split({ children, media, reverse }: { children: ReactNode; media: ReactNode; reverse?: boolean }) {
  return <div className={`split${reverse ? " rev" : ""}`}><div>{children}</div><div>{media}</div></div>;
}

export function PageHead({ title, sub }: { title: string; sub: string }) {
  return (
    <header className="pagehead">
      <div className="wrap">
        <p className="crumb"><Link href="/">Home</Link> / {title}</p>
        <h1>{title}</h1>
        <p className="lead">{sub}</p>
      </div>
    </header>
  );
}

export function Btn({ href, children, tone }: { href: string; children: ReactNode; tone?: "green" | "ghost" | "dark" }) {
  return <Link className={`btn${tone ? " " + tone : ""}`} href={href}>{children}</Link>;
}
