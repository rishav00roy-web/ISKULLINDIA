import { PageHead, Section, Cards, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Learning Centres", "ISKUL INDIA learning centres: planned community and school-based locations.", "/learning-centres/");
export default function Page() {
  return (<>
    <PageHead title="Learning Centres" sub="Planned centres for learners and communities." />
    <Section title="Centre types">
      <Split media={<Photo slot="learning-centre" />}><p>A pilot is planned in Assam. Locations will be announced.</p></Split>
      <Cards items={[["School-based centres","Programmes inside partner schools and institutions."],["Community centres","Adult education and skills for local people."],["Agri learning farms","On-site farm learning spaces."]]} />
    </Section>
  </>);
}
