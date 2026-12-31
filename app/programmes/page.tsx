import Link from "next/link";
import { Btn, PageHead, ProgrammeCards, Rows, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("All programmes", "Every ISKUL India programme: academic support, practical skills and agriculture.", "/programmes/");
export default function Page() {
  return (<>
    <PageHead label="Learn" title="Find the right programme" sub="Three programmes for children, young people and adults." />
    <div className="wrap"><ProgrammeCards level="h2" /></div>
    <Section title="What you can study">
      <Rows items={[
        { name: "School support", text: "Pre-primary to higher secondary classes.", href: "/academic-programmes/" },
        { name: "Adult education", text: "Literacy, digital literacy and continuing education.", href: "/academic-programmes/#adult" },
        { name: "Digital and AI skills", text: "Computers, AI, coding and robotics.", href: "/skill-development/" },
        { name: "Entrepreneurship and finance", text: "Business and money skills.", href: "/skill-development/" },
        { name: "Agriculture", text: "Organic and natural farming, livestock farming and fishery farming.", href: "/agri-innovation/" },
      ]} />
    </Section>
    <Section title="Where you learn">
      <p className="lead">In partner schools, colleges and universities, and at community <Link href="/learning-centres/">learning centres</Link>.</p>
      <p><Btn href="/register/">Enrol</Btn></p>
    </Section>
  </>);
}
