import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "./data";
import { Stack } from "./stack";
type Project = (typeof projects)[number];
export function Cover({ slug }: { slug: string }) {
  return (
    <div className={"cover " + slug} aria-hidden="true">
      {(slug === "readwell" || slug === "oypares") && (
        <div className="screen">
          <i>•••</i>
          <Image
            width={1200}
            height={780}
            src={slug === "readwell" ? "/readwell.png" : "/oy.png"}
            alt=""
          />
        </div>
      )}
      {slug === "weather" && (
        <div className="phone">
          <Image
            src="/gallery/forecast.webp"
            width={800}
            height={1700}
            alt=""
          />
        </div>
      )}
      {slug === "himaware" && (
        <Image src="/sunflower.png" width={580} height={300} alt="" />
      )}
      {(slug === "hulog" || slug === "kiddiepod") && (
        <Image
          src={"/gallery/" + (slug === "hulog" ? "goal" : "library") + ".webp"}
          width={1280}
          height={820}
          alt=""
        />
      )}
    </div>
  );
}
export function Grid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2">
      {items.map((p) => (
        <Link className="card" key={p.slug} href={"/projects/" + p.slug}>
          <Cover slug={p.slug} />
          <h3 className="flex items-center justify-between">
            {p.title}
            <ArrowUpRight />
          </h3>
          <p>{p.summary}</p>
          <Stack items={p.stack.slice(0, 3)} compact />
        </Link>
      ))}
    </div>
  );
}
