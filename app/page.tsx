import Link from "next/link";
import { Btn, Section, Teasers } from "@/components/ui";
import { Carousel } from "@/components/Motion";
import { IMAGES, pageMeta, type Slot } from "@/lib/site";

export const metadata = pageMeta("Learn. Grow. Innovate. Empower India.", "ISKUL INDIA is a national learning ecosystem connecting education, technology, agriculture and entrepreneurship.", "/");
metadata.title = { absolute: "ISKUL INDIA | Learn. Grow. Innovate. Empower India." };

const PROGRAMMES: { href: string; title: string; slot: Slot }[] = [
  { href: "/academic-programmes/", title: "Education Programmes", slot: "classroom" },
  { href: "/skill-development/", title: "Skill Development", slot: "skills-lab" },
  { href: "/agri-innovation/", title: "ISKUL Agri Innovation", slot: "agri-farm" },
  { href: "/smart-agriculture/", title: "Smart Agriculture", slot: "smart-agri" },
  { href: "/innovation-entrepreneurship/", title: "Innovation & Entrepreneurship", slot: "drone-iot" },
  { href: "/learning-centres/", title: "Learning Centres", slot: "learning-centre" },
  { href: "/teacher-recruitment/", title: "Join as a Teacher", slot: "teacher" },
];

const INVOLVED = [
  { href: "/scholarship/", title: "Scholarships", text: "Affordable learning so more students can take part." },
  { href: "/teacher-recruitment/", title: "Join as a Teacher", text: "Register your interest in teaching with us." },
  { href: "/school-partnership/", title: "Partner with Us", text: "Schools, institutions and organisations are welcome." },
  { href: "/news-events/", title: "News & Activities", text: "Updates, events and project stories." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero_bg" src="/images/hero-1600.webp" srcSet="/images/hero-800.webp 800w, /images/hero-1600.webp 1600w" sizes="100vw" alt={IMAGES.hero.alt} width={1600} height={900} fetchPriority="high" />
        <div className="hero_shade" />
        <div className="wrap hero_t">
          <p className="eyebrow">Learn Today. Innovate Tomorrow. Build India.</p>
          <h1>Education Beyond Classrooms. Innovation Beyond Boundaries.</h1>
          <p className="lead">A national learning ecosystem connecting education, technology, agriculture and entrepreneurship.</p>
          <div className="btns">
            <Btn href="/courses/">Explore Courses</Btn>
            <Btn href="/contact/#student" tone="green">Register as Student</Btn>
            <Btn href="/school-partnership/" tone="ghost">Become a Partner</Btn>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap tri">
          <div><p className="eyebrow-s">About ISKUL INDIA</p><h2>Who we are</h2></div>
          <p>ISKUL INDIA is a learning platform owned and managed by <b>LIOS LAB PRIVATE LIMITED</b>, with three joint-venture partners.</p>
          <div><p>We bring school education, practical skills, agriculture and entrepreneurship together so that every Indian learner has a path to learn, grow and build.</p><Link className="plus" href="/about/">Read more</Link></div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <p className="eyebrow-s">Programmes</p>
          <h2>Explore ISKUL INDIA</h2>
          <Carousel label="Programmes">
            {PROGRAMMES.map((p) => (
              <Link className="pcard" href={p.href} key={p.href}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/${p.slot}-800.webp`} alt="" width={800} height={450} loading="lazy" />
                <span className="plus">{p.title}</span>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="sec nopad-b">
        <div className="wrap">
          <p className="eyebrow-s">ISKUL Agri Innovation</p>
          <h2>Every school a learning farm</h2>
          <p className="lead">Farming comes into the classroom, from school kitchen gardens to smart agriculture. Our pilot begins in Assam.</p>
          <p className="small">Student participation is voluntary, educational, age-appropriate and supervised, and follows child labour laws.</p>
          <Btn href="/agri-innovation/" tone="green">Explore Agri Innovation</Btn>
          <figure className="photo overlap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/smart-agri-1600.webp" srcSet="/images/smart-agri-800.webp 800w, /images/smart-agri-1600.webp 1600w" sizes="(min-width:1200px) 1120px, 100vw" alt={IMAGES["smart-agri"].alt} width={1600} height={900} loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <p className="eyebrow-s light">Impact</p>
          <h2>Impact we are working towards</h2>
          <p className="lead">Our first targets, to be updated with real figures.</p>
          <div className="stats">
            <div><b>10,000</b><span>Learners</span></div>
            <div><b>100</b><span>Partner schools</span></div>
            <div><b>50</b><span>Learning farms</span></div>
            <div><b>500</b><span>Teachers</span></div>
          </div>
          <p className="small">These are <b>targets / placeholder numbers</b> for planning, not achieved results.</p>
        </div>
      </section>

      <Section eyebrow="Get involved" title="Learn with us, teach with us, partner with us">
        <Teasers items={INVOLVED} />
      </Section>

      <section className="sec alt slant">
        <div className="wrap">
          <p className="eyebrow-s">Contact</p>
          <h2>Questions about courses, partnerships or teaching?</h2>
          <Btn href="/contact/">Contact Us</Btn>
        </div>
      </section>
    </>
  );
}
