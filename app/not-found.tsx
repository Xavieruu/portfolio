import Link from "next/link";
export default function NotFound() {
  return (
    <article>
      <h1>Page not found</h1>
      <Link className="primary mt-8" href="/">
        Back home
      </Link>
    </article>
  );
}
