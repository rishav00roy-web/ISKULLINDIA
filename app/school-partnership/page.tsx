import { PageHead, Section, Ticks, Btn, AgriNote, Notice } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Institution Partnership", "Partner your school, college or university with ISKUL INDIA for programmes and AGRIKUL training.", "/school-partnership/");
export default function Page() {
  return (<>
    <PageHead title="Institution Partnership" sub="Bring ISKUL INDIA programmes to your school, college or university." />
    <Section title="What partnership can include">
      <Ticks items={["Academic and skill programmes","AGRIKUL agricultural training","Teacher training","Exhibitions and student projects"]} />
      <Notice title="For schools, colleges and universities">ISKUL INDIA works with schools, colleges and universities. Terms depend on each institution and are set out in a signed agreement.</Notice>
      <AgriNote />
    </Section>
    <Section title="Other partners" alt>
      <p>Farmers, NGOs and companies can also partner with us.</p>
      <Btn href="/register/education-institute/">Register as an Institution</Btn> <Btn href="/contact/#partner" tone="dark">Other partners: contact us</Btn>
    </Section>
  </>);
}
