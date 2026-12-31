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
        <p className="small legal">
          <span>An initiative of LIOS J.V. with Gousamuh Gramaya Foundation, Lios Agrotech Private Limited and Gramya Sarvodaya Foundation.</span>
          <span>&copy; ISKUL India. <Link href="/terms/">Terms and Conditions</Link> <Link href="/privacy/">Privacy Policy</Link></span>
        </p>
      </div>
    </footer>
  );
}
