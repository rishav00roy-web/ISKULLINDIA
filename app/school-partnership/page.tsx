import { PageHead, Section, Ticks, Btn, AgriNote } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("School Partnership", "Partner your school with ISKUL INDIA for programmes and Agri Innovation farms.", "/school-partnership/");
export default function Page() {
  return (<>
    <PageHead title="School Partnership" sub="Bring ISKUL INDIA programmes to your school." />
    <Section title="What partnership can include">
      <Ticks items={["Academic and skill programmes","Agri clubs and learning farms","Teacher training","Exhibitions and student projects"]} />
      <p className="small">Partnership terms are agreed individually.</p>
      <AgriNote />
    </Section>
    <Section title="Other partners" alt>
      <p>Farmers, NGOs, companies and institutions can also partner with us.</p>
      <Btn href="/contact/#partner">Become a partner</Btn>
    </Section>
  </>);
}
