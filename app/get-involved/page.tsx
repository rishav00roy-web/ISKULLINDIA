import Link from "next/link";
import Photo from "@/components/Photo";
import { PageHead, Rows, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Get involved", "Apply for a scholarship, teach with ISKUL India or partner your institution.", "/get-involved/");
export default function Page() {
  return (<>
    <PageHead title="Help more students learn" sub="Learn with support, teach with us, or bring our programmes to your institution." slot="field-demo" />
    <Section title="Choose your way">
      <Rows items={[
        { name: "Scholarships", text: "For students who need support with the cost of learning.", href: "/scholarship/" },
        { name: "Teacher recruitment", text: "For teachers, instructors and trainers.", href: "/teacher-recruitment/" },
        { name: "Institutional partnerships", text: "For schools, colleges and universities.", href: "/school-partnership/" },
      ]} />
    </Section>
    <Section title="Other partners">
      <Photo slot="partnership" />
      <p className="lead">Farmers, NGOs and companies can also partner with us.</p>
      <p><Link className="tl" href="/contact/#partner">Tell us about your organisation</Link></p>
    </Section>
  </>);
}
