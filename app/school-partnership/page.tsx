import { PageHead, Section, Ticks, Btn, AgriNote, Notice } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Education Institute Partnership", "Partner your school, college or other education institution with ISKUL INDIA for programmes and AGRIKUL learning farms.", "/school-partnership/");
export default function Page() {
  return (<>
    <PageHead title="Education Institute Partnership" sub="Bring ISKUL INDIA programmes to your school or education institution." />
    <Section title="What partnership can include">
      <Ticks items={["Academic and skill programmes","Agri clubs and learning farms","Teacher training","Exhibitions and student projects"]} />
      <Notice title="For every kind of education institution">ISKUL INDIA partnerships are open to schools, colleges, universities, ITIs and vocational institutes, coaching centres and other learning centres. Terms depend on each institution and are set out in a signed agreement.</Notice>
      <AgriNote />
    </Section>
    <Section title="Other partners" alt>
      <p>Farmers, NGOs and companies can also partner with us.</p>
      <Btn href="/contact/#partner">Become a partner</Btn>
    </Section>
  </>);
}
