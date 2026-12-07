import { PageHead, Section, Ticks, Notice, Btn, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Teacher Recruitment", "Join ISKUL INDIA as a teacher: register your interest.", "/teacher-recruitment/");
export default function Page() {
  return (<>
    <PageHead title="Teacher Recruitment" sub="Teach with us. Help India's learners grow." />
    <Section title="Who we are looking for">
      <Split media={<Photo slot="teacher" />}>
        <Ticks items={["School teachers across subjects","Computer, AI, coding and robotics instructors","Agriculture and vocational trainers","Communication and creative writing mentors"]} />
        <Notice title="Important">Registration does <b>not</b> guarantee employment.</Notice>
      </Split>
    </Section>
    <Section title="Register interest" alt><Btn href="/register/teacher/">Register as a teacher</Btn></Section>
  </>);
}
