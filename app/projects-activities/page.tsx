import { PageHead, Section, Cards, AgriNote } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Projects & Activities", "Projects and activities run by ISKUL INDIA.", "/projects-activities/");
export default function Page() {
  return (<>
    <PageHead title="Projects & Activities" sub="Activities that bring learning to life." />
    <Section title="Activities" intro="Activities we run with partner schools, colleges and universities.">
      <Cards items={[["Agri club","Weekly agriculture activities at school."],["Coding club","Building simple apps and robots."],["Exhibition","Annual showcase of student work."],["Farmer-school visit","Farmers share knowledge with students."]]} />
      <AgriNote />
    </Section>
  </>);
}
