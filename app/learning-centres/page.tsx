import Link from "next/link";
import { PageHead, Rows, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Learning centres", "ISKUL India learning centres: inside partner institutions, in the community and on learning farms.", "/learning-centres/");
export default function Page() {
  return (<>
    <PageHead label="Learn" title="Learning close to home" sub="Places to learn for students, adults and whole communities." slot="learning-centre" />
    <Section title="Three kinds of centre">
      <Rows items={[
        { name: "In partner institutions", text: "Programmes inside schools, colleges and universities." },
        { name: "In the community", text: "Adult education and skills for local people." },
        { name: "On learning farms", text: "Farm spaces where students learn by doing." },
      ]} />
      <p><Link className="tl" href="/school-partnership/">Host a centre at your institution</Link></p>
    </Section>
  </>);
}
