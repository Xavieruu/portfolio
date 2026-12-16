import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { projects, credentials, email, resume } from "../components/data";
import { Grid } from "../components/work";
import { Contact } from "../components/controls";
import Activity from "../components/activity";
import Art from "../components/art";
export default function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <a className="available" href="#contact">
            <i />
            Available for opportunities
          </a>
          <h1>Hi, I’m Xavier.</h1>
          <h2>Web & mobile developer</h2>
          <p>
            I’m a third-year IT student at NU Manila. I build websites and
            mobile apps for everyday tasks, from practicing reading to planning
            a commute.
          </p>
          <div className="flex items-center gap-7">
            <a className="primary" href="#work">
              View my work <ArrowDown />
            </a>
            <a
              className="inline-flex items-center gap-2 font-medium"
              href={resume}
              target="_blank"
              rel="noopener"
            >
              Résumé <Download size={17} />
            </a>
          </div>
        </div>
        <Art />
      </div>
      <section id="work">
        <div className="flex items-center justify-between mb-7">
          <h2>Selected work</h2>
          <Link href="/projects" className="inline-flex items-center gap-2">
            All projects <ArrowRight size={18} />
          </Link>
        </div>
        <Grid items={projects.slice(0, 4)} />
      </section>
      <section id="about" className="split">
        <h2>About me</h2>
        <div>
          <p>
            I’m Ashton Xavier E. Maitim, a third-year BSIT student specializing
            in Mobile and Web Applications at National University Manila.
          </p>
          <p>
            I like working on both sides of an app, from the first screen
            someone sees to the database that remembers where they left off.
            Lately I’ve been exploring how to track shared savings in{" "}
            <Link href="/projects/hulog">Hulog</Link>.
          </p>
          <h3>Technical skills</h3>
          {[
            ["Web", "HTML, CSS, JavaScript, React, Next.js"],
            ["Mobile", "Flutter, Dart, Java, Android Studio"],
            ["Data & tools", "Firebase, SQL Server, SQLite, Git"],
          ].map(([l, v]) => (
            <div className="skill" key={l}>
              <b>{l}</b>
              {v}
            </div>
          ))}
        </div>
      </section>
      <section className="split" id="certificates">
        <h2>Certifications</h2>
        <div>
          {credentials.map(([name, issuer, url]) => (
            <a
              key={name}
              className="row"
              target="_blank"
              rel="noopener"
              href={url}
            >
              <span>
                {name}
                <small>{issuer} · 2026</small>
              </span>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <Activity />
      <section className="split" id="contact">
        <div>
          <h2>Get in touch</h2>
          <p>
            I’m open to internships, part-time roles, freelance work and
            collaborations.
          </p>
          <a href={"mailto:" + email}>{email} ↗</a>
        </div>
        <Contact />
      </section>
    </>
  );
}
