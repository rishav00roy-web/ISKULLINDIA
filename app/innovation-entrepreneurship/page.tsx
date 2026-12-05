import { PageHead, Section, Cards } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Innovation & Entrepreneurship", "Innovation and entrepreneurship at ISKUL INDIA: ideas, projects and enterprise skills.", "/innovation-entrepreneurship/");
export default function Page() {
  return (<>
    <PageHead title="Innovation & Entrepreneurship" sub="From curiosity to enterprise." />
    <Section title="What we encourage">
      <Cards items={[["Idea labs","Turning problems into project ideas."],["Student startups","Simple, safe enterprise projects."],["Mentoring","Guidance from teachers and partners."],["Showcases","Exhibitions of student innovation."]]} />
    </Section>
  </>);
}
