import { PageHead, Section, Cards, Btn } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Courses", "Planned courses at ISKUL INDIA: school, skills, agriculture and entrepreneurship.", "/courses/");
export default function Page() {
  return (<>
    <PageHead title="Courses" sub="A starting list of planned courses. Details and dates will be announced." />
    <Section title="Course categories">
      <Cards items={[["School Support","Classes pre-primary to higher secondary."],["Digital & AI Skills","Computers, AI, coding and robotics."],["Communication & Writing","Spoken English-medium communication and creative writing."],["Agri Innovation","Learning farm and smart agriculture basics."],["Entrepreneurship & Finance","Business and money skills."],["Adult Education","Literacy, digital literacy and continuing education."]]} />
      <p className="small">Course listings are indicative. Enrolment is not open online yet; use the Contact page to register interest.</p>
      <Btn href="/contact/#student">Register interest</Btn>
    </Section>
  </>);
}
