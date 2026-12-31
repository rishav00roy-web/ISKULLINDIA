import { Btn, PageHead, Section, Ticks } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Teacher recruitment", "Teach with ISKUL India: register your interest.", "/teacher-recruitment/");
export default function Page() {
  return (<>
    <PageHead label="Get involved" title="Teach with ISKUL India" sub="Join our teacher network and reach learners across India." slot="teacher" />
    <Section title="Who we are looking for">
      <Ticks items={["School teachers across subjects", "Computer, AI, coding and robotics instructors", "Agriculture and vocational trainers"]} />
    </Section>
    <Section title="Keep ready">
      <Ticks items={["Aadhaar card, front and back", "PAN card", "A recent photo of yourself", "Your highest qualification certificate"]} />
      <p><Btn href="/register/teacher/">Register as a teacher</Btn></p>
      <p className="small">Registration does not guarantee employment.</p>
    </Section>
  </>);
}
