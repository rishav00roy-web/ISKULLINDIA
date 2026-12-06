import Link from "next/link";
import { CONTACT, NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="fgrid">
          {NAV.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>{g.items.map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="fbrand fbrand_low">
          <span className="logotile">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.webp" alt="ISKUL INDIA" width={720} height={480} loading="lazy" /></span>
          <p><b>Learn. Grow. Innovate. Empower India.</b></p>
          <p className="small">Owned and managed by <b>LIOS LAB PRIVATE LIMITED</b>. Joint-venture partners: Gousamuh Gramaya Foundation, Lios Agrotech Private Limited, Gramya Sarvodaya Foundation.</p>
        </div>
        <p className="small fcontact">WhatsApp <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">{CONTACT.phone}</a> · Call <a href={CONTACT.tel}>{CONTACT.phone}</a>{CONTACT.email && <> · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></>}</p>
        <p className="small legal">
          ISKUL INDIA does not currently claim government recognition, board affiliation or accreditation. Final ownership, IP and partner roles follow the signed joint-venture agreements. &copy; 2026 ISKUL INDIA. <Link href="/privacy/">Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
}
