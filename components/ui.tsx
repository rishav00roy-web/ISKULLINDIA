import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import Photo from "@/components/Photo";
import { IMAGES, type Slot } from "@/lib/site";

export type Tone = "blue" | "yellow" | "green";

/** One band of a page: a thin line, the heading on the left and the content on the right. `wide` puts the content under the heading. `band` fills the width with colour, for one statement on a page. */
export function Section({ title, id, wide, band, children }: { title: string; id?: string; wide?: boolean; band?: boolean; children?: ReactNode }) {
  return (
    <section className={`sec${band ? " band" : ""}`} id={id}>
      <div className={`wrap${wide ? "" : " duo"}`}>
        <h2>{title}</h2>
        <div className="sec_c">{children}</div>
      </div>
    </section>
  );
}

/** Name and explanation pairs, separated by thin lines. `href` turns the name into a link. */
export function Rows({ items }: { items: { name: string; text: string; href?: string }[] }) {
  return (
    <dl className="rows">
      {items.map((i) => <div key={i.name}><dt>{i.href ? <Link href={i.href}>{i.name}</Link> : i.name}</dt><dd>{i.text}</dd></div>)}
    </dl>
  );
}

/** Like Rows, with a picture above each name. */
export function Pics({ items }: { items: { slot: Slot; name: string; text: string; href?: string }[] }) {
  return (
    <ul className="pics">
      {items.map((i) => <li key={i.name}><Photo slot={i.slot} /><h3>{i.href ? <Link href={i.href}>{i.name}</Link> : i.name}</h3><p>{i.text}</p></li>)}
    </ul>
  );
}

export function Ticks({ items }: { items: ReactNode[] }) {
  return <ul className="ticks">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

/** A statement whose words light up one by one while scrolling (see Motion.tsx). */
export function Words({ text }: { text: string }) {
  return <blockquote className="words">{text.split(" ").map((w, i) => <Fragment key={i}><span>{w}</span>{" "}</Fragment>)}</blockquote>;
}

export function Notice({ title, children }: { title: string; children: ReactNode }) {
  return <aside className="notice"><h3>{title}</h3><p>{children}</p></aside>;
}

export const AgriNote = () => (
  <p className="small">Student participation in agriculture is voluntary, age-appropriate and supervised. Training and certificates never depend on producing anything.</p>
);

/** Top of an inner page. With `tone` the text sits on the programme's colour, with a slanted edge against the photo. */
export function PageHead({ title, sub, slot, tone, children }: { title: string; sub?: string; slot?: Slot; tone?: Tone; children?: ReactNode }) {
  return (
      <header className={`ph${slot ? " has_photo" : ""}${tone ? ` toned ${tone}` : ""}`}>
        <div className="ph_t">
          <h1>{title}</h1>
          {sub && <p className="lead">{sub}</p>}
          {children}
        </div>
        {slot && <Photo slot={slot} priority />}
      </header>
  );
}

export function Btn({ href, children, tone }: { href: string; children: ReactNode; tone?: "ghost" }) {
  return <Link className={`btn${tone ? " " + tone : ""}`} href={href}>{children}</Link>;
}

const PROGRAMMES: { href: string; title: string; text: string; slot: Slot; tone: Tone }[] = [
  { href: "/academic-programmes/", title: "Academic programmes", text: "Pre-primary to higher secondary, plus adult education", slot: "science-class", tone: "blue" },
  { href: "/skill-development/", title: "Skill development", text: "Computers, AI, coding and life skills", slot: "skills-lab", tone: "yellow" },
  { href: "/agri-innovation/", title: "AGRIKUL", text: "Learn agriculture and earn towards education", slot: "field-bags", tone: "green" },
];

/** The three programme cards on the home page and All programmes. */
export function ProgrammeCards({ level: H }: { level: "h2" | "h3" }) {
  return (
    <div className="pcards">
      {PROGRAMMES.map((p) => (
        <Link className={`pcard ${p.tone}`} href={p.href} key={p.href}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/${p.slot}-800.webp`} alt="" style={{ objectPosition: IMAGES[p.slot].card }} width={800} height={450} />
          <div className="pcard_t"><H>{p.title}</H><p>{p.text}</p></div>
        </Link>
      ))}
    </div>
  );
}
