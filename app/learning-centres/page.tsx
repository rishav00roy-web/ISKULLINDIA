import { PageHead, Section, Cards, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Learning Centres", "ISKUL INDIA learning centres: community and school-based locations.", "/learning-centres/");
export default function Page() {
  return (<>
    <PageHead title="Learning Centres" sub="Centres for learners and communities." />
    <Section title="Centre types">
      <Split media={<Photo slot="learning-centre" />}><p>Learning centres for communities and partner institutions across India.</p></Split>
      <Cards items={[["School-based centres","Programmes inside partner schools and institutions."],["Community centres","Adult education and skills for local people."],["Agri learning farms","On-site farm learning spaces."]]} />
    </Section>
  </>);
}
