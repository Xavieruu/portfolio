import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, github } from "../../../components/data";
import Gallery from "../../../components/gallery";
import { Stack } from "../../../components/stack";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await project(props);
  return { title: p.title, description: p.summary };
}
export default async function Page(props: Props) {
  const p = await project(props);
  return (
    <article className="detail">
      <Link href="/projects">← All projects</Link>
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
      {p.repo && (
        <div className="my-6 flex gap-6 flex-wrap">
          {p.repo && <a href={github + "/" + p.repo}>Source ↗</a>}
          {p.demo && <a href={p.demo}>Live demo ↗</a>}
        </div>
      )}
      <Gallery
        images={p.images}
        caption={p.caption}
        portrait={p.slug === "weather"}
      />
      <h2>The challenge</h2>
      <p>{p.problem}</p>
      <h2>Approach</h2>
      <p>{p.solution}</p>
      <h2>{p.slug === "hulog" ? "Prototype and roadmap" : "Key features"}</h2>
      <ul className="features">
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <h2>Tech stack</h2>
      <Stack items={p.stack} />
      <p>{p.detail}</p>
      <Link
        className="primary mt-8"
        href={
          "/projects/" +
          projects[(projects.indexOf(p) + 1) % projects.length].slug
        }
      >
        Next project →
      </Link>
    </article>
  );
}
