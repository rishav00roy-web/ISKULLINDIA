import Link from "next/link";
import { PageHead, Rows, Section, Ticks } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("About us", "Why ISKUL India exists: affordable, good-quality education for every child in India, wherever they live.", "/about/");
export default function Page() {
  return (<>
    <PageHead label="About" title="A good education, wherever you live" sub="Every child in India deserves a good education, wherever they live and whatever their family earns." slot="field-row" />
    <Section title="Our purpose">
      <p className="lead">ISKUL India makes good-quality learning affordable and brings it closer to children in villages, small towns and low-income areas.</p>
      <p>We connect school education, practical skills, technology and agriculture, so that learning leads to real opportunities.</p>
    </Section>
    <Section title="What we make easier">
      <Rows items={[
        { name: "Cost", text: "Low fees, scholarships and seats supported by partners." },
        { name: "Distance", text: "Programmes in partner institutions and community learning centres, close to home." },
        { name: "Good teaching", text: "We recruit and support trained teachers." },
        { name: "Digital skills", text: "Computers, AI and coding for every learner." },
        { name: "Skills for work", text: "Practical, job-ready skills alongside school subjects." },
      ]} />
    </Section>
    <Section title="Our vision">
      <blockquote>Affordable, quality education, practical skills and innovation for every Indian.</blockquote>
    </Section>
    <Section title="Our mission">
      <Ticks items={["Offer school and adult education that is practical and inclusive.", "Build skills in technology, communication, enterprise and life.", "Connect learning with agriculture and real-world projects.", "Make learning affordable through scholarships and community partnerships.", "Support teachers, schools, colleges, universities and local innovators."]} />
      <p className="links"><Link className="tl" href="/programmes/">Explore programmes</Link><Link className="tl" href="/contact/">Contact us</Link></p>
    </Section>
  </>);
}
