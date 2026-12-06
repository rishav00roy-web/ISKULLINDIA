import { PageHead, Section, Cards, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Skill Development", "Computers, AI, coding, robotics, communication, entrepreneurship, vocational, financial and life skills.", "/skill-development/");
export default function Page() {
  return (<>
    <PageHead title="Skill Development" sub="Practical skills for study, work and enterprise." />
    <Section title="Skill areas">
      <Cards items={[["Computers","Everyday computing and productivity tools."],["AI","Understanding and using AI responsibly."],["Coding and robotics","Block and text coding, electronics and robot building."],["Communication","Speaking, listening and confidence."],["Creative writing","Stories, essays and expression."],["Entrepreneurship","Ideas, planning and small business basics."],["Vocational skills","Hands-on trades and livelihoods."],["Financial skills","Managing money, saving and using digital payments safely."],["Life skills","Teamwork, problem solving and wellbeing."]]} />
    </Section>
    <Section title="Learning by making" alt>
      <Split media={<Photo slot="skills-lab" />}><p>Students will build, code and test real projects in skills labs, from simple circuits to small robots.</p></Split>
    </Section>
  </>);
}
