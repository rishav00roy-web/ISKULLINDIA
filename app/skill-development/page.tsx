import Photo from "@/components/Photo";
import { Btn, PageHead, Rows, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Skill development", "Computers, AI, coding, robotics, entrepreneurship, vocational, financial and life skills.", "/skill-development/");
export default function Page() {
  return (<>
    <PageHead tone="yellow" title="Skills for study, work and life" sub="Practical skills, learned by making real things." slot="skills-lab" />
    <Section title="Digital">
      <Rows items={[
        { name: "Computers", text: "Everyday computing and productivity tools." },
        { name: "AI", text: "Understanding and using AI responsibly." },
        { name: "Coding and robotics", text: "Block and text coding, electronics and robot building." },
      ]} />
    </Section>
    <Section title="Work and money">
      <Rows items={[
        { name: "Entrepreneurship", text: "Ideas, planning and small business basics." },
        { name: "Vocational skills", text: "Hands-on trades and livelihoods." },
        { name: "Financial skills", text: "Managing money, saving and using digital payments safely." },
      ]} />
    </Section>
    <Section title="Life">
      <Rows items={[{ name: "Life skills", text: "Teamwork, problem solving and wellbeing." }]} />
    </Section>
    <Section title="From idea to enterprise">
      <Photo slot="drone-iot" />
      <Rows items={[
        { name: "Idea labs", text: "Turning problems into project ideas." },
        { name: "Student projects", text: "Simple, safe enterprise projects." },
        { name: "Mentoring", text: "Guidance from teachers and partners." },
        { name: "Showcases", text: "Exhibitions of student innovation." },
      ]} />
      <p><Btn href="/register/student/">Enrol as a student</Btn></p>
    </Section>
  </>);
}
