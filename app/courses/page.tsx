import { PageHead, Section, Cards, Btn } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Courses", "Courses at ISKUL INDIA: school, skills, agriculture and entrepreneurship.", "/courses/");
export default function Page() {
  return (<>
    <PageHead title="Courses" sub="School, skills, agriculture and entrepreneurship courses." />
    <Section title="Course categories">
      <Cards items={[["School support","Pre-primary to higher secondary classes."],["Digital and AI skills","Computers, AI, coding and robotics."],["Communication and writing","Spoken English, communication and creative writing."],["Agriculture (AGRIKUL)","Organic and natural farming, livestock farming and fishery farming."],["Entrepreneurship and finance","Business and money skills."],["Adult education","Literacy, digital literacy and continuing education."]]} />
      <Btn href="/register/student/">Register as a student</Btn>
    </Section>
  </>);
}
