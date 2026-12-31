import Link from "next/link";
import { PageHead } from "@/components/ui";
import { ENROL, pageMeta } from "@/lib/site";
export const metadata = pageMeta("Enrol", "Enrol with ISKUL India as a student, an institution or a teacher.", "/register/");
export default function Page() {
  return (<>
    <PageHead title="Who is enrolling?" />
    <div className="wrap">
      <ul className="choose">
        {ENROL.map((e) => <li key={e.href}><Link href={e.href}><h2>{e.label}</h2><p>{e.desc}.</p><p>Keep ready: {e.ready}</p></Link></li>)}
      </ul>
      <p className="lead">Can&apos;t find your school on the student form? Ask your school to register first.</p>
    </div>
  </>);
}
