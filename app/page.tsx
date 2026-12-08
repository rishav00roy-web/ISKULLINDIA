import Link from "next/link";
import { Btn, Section, Teasers } from "@/components/ui";
import Photo from "@/components/Photo";
import { Carousel } from "@/components/Motion";
import { IMAGES, pageMeta, type Slot } from "@/lib/site";

export const metadata = pageMeta("Learn. Grow. Innovate. Empower India.", "ISKUL INDIA brings affordable, good-quality education to learners across India, connecting school, skills, agriculture and entrepreneurship.", "/");
metadata.title = { absolute: "ISKUL INDIA | Learn. Grow. Innovate. Empower India." };

const PROGRAMMES: { href: string; title: string; slot: Slot }[] = [
  { href: "/academic-programmes/", title: "Academic Programmes", slot: "classroom" },
  { href: "/skill-development/", title: "Skill Development", slot: "skills-lab" },
  { href: "/agri-innovation/", title: "AGRIKUL", slot: "agri-farm" },
  { href: "/innovation-entrepreneurship/", title: "Innovation & Entrepreneurship", slot: "drone-iot" },
  { href: "/learning-centres/", title: "Learning Centres", slot: "learning-centre" },
  { href: "/teacher-recruitment/", title: "Join as a Teacher", slot: "teacher" },
];

const INVOLVED = [
  { href: "/scholarship/", title: "Scholarships", text: "Affordable learning so more students can take part." },
  { href: "/teacher-recruitment/", title: "Join as a Teacher", text: "Register your interest in teaching with us." },
  { href: "/school-partnership/", title: "Partner with us", text: "Schools, colleges, universities and other organisations are welcome." },
  { href: "/news-events/", title: "News & Activities", text: "Updates, events and project stories." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero_grid">
          <div className="hero_t">
            <p className="eyebrow">Learn Today. Innovate Tomorrow. Build India.</p>
            <h1>Education Beyond Classrooms. Innovation Beyond Boundaries.</h1>
            <p className="lead">Affordable, good-quality education for every learner across India.</p>
          </div>
          <Photo slot="hero" priority className="hero_photo" />
        </div>
      </section>

      <section className="sec">
        <div className="wrap tri">
          <div><h2>Who we are</h2></div>
          <p>ISKUL INDIA is a learning platform owned and managed by <b>LIOS LAB PRIVATE LIMITED</b>, with three joint-venture partners.</p>
          <div><p>Our aim is simple: good education that every family in India can afford. We bring school education, practical skills, agriculture and entrepreneurship together in one place.</p><Link className="plus" href="/about/">Read more</Link></div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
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

      <section className="sec">
        <div className="wrap">
          <h2>Every school a learning farm</h2>
          <p className="lead">Through AGRIKUL, students at schools, colleges and universities learn farming and earn while they learn.</p>
          <p className="small">Student participation is voluntary, age-appropriate and supervised.</p>
          <Btn href="/agri-innovation/" tone="green">Explore AGRIKUL</Btn>
          <figure className="photo wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/smart-agri-1600.webp" srcSet="/images/smart-agri-800.webp 800w, /images/smart-agri-1600.webp 1600w" sizes="(min-width:1200px) 1120px, 100vw" alt={IMAGES["smart-agri"].alt} width={1600} height={900} loading="lazy" />
          </figure>
        </div>
      </section>

      <Section title="Learn with us, teach with us, partner with us">
        <Teasers items={INVOLVED} />
      </Section>

      <section className="sec alt slant">
        <div className="wrap">
          <h2>Questions about courses, partnerships or teaching?</h2>
          <Btn href="/contact/">Contact Us</Btn>
        </div>
      </section>
    </>
  );
}
