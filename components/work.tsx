import Image from "next/image";
import Link from "next/link";
import { CloudSun, ArrowUpRight, Orbit, Coins } from "lucide-react";
import { projects } from "./data";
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
          <i />
          Manila
          <CloudSun />
          <strong>29°</strong>Partly cloudy
          <div>
            Now　　 2 PM　　 3 PM
            <br />
            29°　　　 30°　　　 28°
          </div>
        </div>
      )}
      {slug === "himaware" && (
        <Image src="/sunflower.png" width={580} height={300} alt="" />
      )}
      {slug === "hulog" && (
        <>
          <Coins /> Hulog
        </>
      )}
      {slug === "kiddiepod" && (
        <>
          <Orbit /> KiddiePod
        </>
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
        </Link>
      ))}
    </div>
  );
}
