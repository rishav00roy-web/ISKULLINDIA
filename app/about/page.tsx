import { PageHead, Section, Split, Cards } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("About Us", "Why ISKUL INDIA exists: affordable, good-quality education for every child in India, including children from poor and rural areas.", "/about/");
export default function Page() {
  return (<>
    <PageHead title="About Us" sub="Affordable, good-quality education for learners across India." />
    <Section title="Our purpose">
      <p className="lead">Every child in India deserves a good education, wherever they live and whatever their family earns.</p>
      <p>ISKUL INDIA makes good-quality learning affordable and brings it closer to children in villages, small towns and low-income areas. We connect school education, practical skills, technology and agriculture, so that learning leads to real opportunities. Our tagline is <b>Learn Today. Innovate Tomorrow. Build India.</b></p>
    </Section>
    <Section title="What children in poor areas face" alt>
      <Split media={<Photo slot="field-behind" />}>
        <p>Millions of bright, hard-working children are held back by things they cannot control:</p>
        <Cards small items={[
          ["Cost", "Fees, books and travel are hard for many families to afford."],
          ["Distance", "Good schools and coaching are often far from home."],
          ["Teachers", "Many schools have too few trained teachers."],
          ["Digital access", "Computers, internet and digital skills are out of reach."],
          ["Skills for work", "Lessons rarely link to skills that lead to jobs."],
          ["Family income", "Some children leave school early to support their families."],
        ]} />
      </Split>
    </Section>
    <Section title="How ISKUL INDIA helps">
      <Split reverse media={<Photo slot="learning-centre" />}>
        <Cards small items={[
          ["Affordable learning", "Low fees, scholarships and seats supported by partners."],
          ["Learning close to home", "Programmes in partner schools and community learning centres."],
          ["Good teachers", "We recruit and support trained teachers."],
          ["Digital skills", "Computers, AI and coding for every learner."],
          ["Skills that pay", "Practical, job-ready skills alongside school subjects."],
          ["Earn while you learn", "Through AGRIKUL, students learn farming and earn towards their own education."],
        ]} />
      </Split>
    </Section>
  </>);
}
