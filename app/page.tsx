import Link from "next/link";
import Photo from "@/components/Photo";
import Shots from "@/components/Shots";
import { ProgrammeCards } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Learn. Grow. Innovate. Empower India.", "Good education every family in India can afford: academic support, practical skills and digital learning through partner institutions and community learning centres.", "/");
metadata.title = { absolute: "ISKUL India | Learn. Grow. Innovate. Empower India." };

const SHOTS = [
  { file: "soil-smiles", alt: "Students filling seedling bags together, two of them smiling at the camera" },
  { file: "talk-boys", alt: "Students seated in rows on green chairs during an outdoor session" },
  { file: "talk-open-air", alt: "A student standing to speak while classmates listen outdoors" },
];

export default function Home() {
  return (
    <div className="wrap home">
      <section className="hero">
        <Photo slot="classroom" priority />
        <div className="hero_t">
          <p className="label">Learn. Grow. Innovate. Empower India</p>
          <h1>Good education every family in India can afford</h1>
          <p className="lead">Affordable academic support, practical skills and digital learning through partner institutions and community learning centres.</p>
          <p><Link className="tl hero_go" href="/programmes/">Explore learning programmes</Link></p>
        </div>
      </section>

      <section className="explore">
        <div className="explore_h">
          <h2>Explore ISKUL India</h2>
          <Link className="tl" href="/programmes/">All programmes</Link>
        </div>
        <ProgrammeCards level="h3" />
      </section>

      <section className="explore">
        <div className="explore_h">
          <h2>Our students</h2>
          <Link className="tl" href="/gallery/">Gallery</Link>
        </div>
        <Shots items={SHOTS} />
      </section>

      <section className="strip">
        <h2>Get involved</h2>
        <Link className="tl" href="/scholarship/">Scholarships</Link>
        <Link className="tl" href="/teacher-recruitment/">Teacher recruitment</Link>
        <Link className="tl" href="/school-partnership/">Institutional partnerships</Link>
      </section>
    </div>
  );
}
