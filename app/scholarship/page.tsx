import { PageHead, Section, Ticks, Btn } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Scholarship Programme", "Scholarships and affordable learning at ISKUL INDIA.", "/scholarship/");
export default function Page() {
  return (<>
    <PageHead title="Scholarship Programme" sub="Making quality learning affordable." />
    <Section title="Our approach">
      <Ticks items={["Need-based support for deserving students.","Merit and talent recognition.","Affordable fee structures for families.","Seats supported by partners and donors."]} />
      <p className="small">Scholarship criteria, amounts and dates are not finalised and will be announced.</p>
    </Section>
    <Section title="Interested?" alt><Btn href="/contact/#student">Ask about scholarships</Btn></Section>
  </>);
}
