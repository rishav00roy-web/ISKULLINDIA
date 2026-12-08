import { PageHead, Section, Ticks } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Vision & Mission", "Our vision and mission: affordable, quality education, practical skills and innovation for every Indian.", "/vision-mission/");
export default function Page() {
  return (<>
    <PageHead title="Vision & Mission" sub="Learn. Grow. Innovate. Empower India." />
    <Section title="Our vision"><blockquote>Affordable, Quality Education, Practical Skills and Innovation for Every Indian.</blockquote></Section>
    <Section title="Our mission" alt>
      <Ticks items={["Offer school and adult education that is practical and inclusive.","Build skills in technology, communication, enterprise and life.","Connect learning with agriculture and real-world projects.","Make learning affordable through scholarships and community partnerships.","Support teachers, schools, colleges, universities and local innovators."]} />
    </Section>
    <Section title="Brand promise"><p className="big">Learn. Grow. Innovate. Empower India.</p></Section>
  </>);
}
