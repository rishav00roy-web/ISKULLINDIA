import Link from "next/link";
import { NAV } from "@/lib/site";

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
          <p className="small">An initiative of <b>LIOS J.V.</b> with Gousamuh Gramaya Foundation, Lios Agrotech Private Limited and Gramya Sarvodaya Foundation.</p>
        </div>
        <p className="small legal">
          &copy; 2026 ISKUL INDIA. <Link href="/terms/">Terms and Conditions</Link> · <Link href="/privacy/">Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
}
