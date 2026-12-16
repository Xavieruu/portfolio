import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, github } from "../../../components/data";
import { Cover } from "../../../components/work";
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
      <div className="my-6 flex gap-6 flex-wrap">
        {p.stack.join(" · ")}
        {p.repo && <a href={github + "/" + p.repo}>Source ↗</a>}
        {p.demo && <a href={p.demo}>Live demo ↗</a>}
      </div>
      <Cover slug={p.slug} />
      {p.slug === "weather" && <small>Illustrative forecast mockup</small>}
      <h2>The challenge</h2>
      <p>{p.problem}</p>
      <h2>Approach</h2>
      <p>{p.solution}</p>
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
