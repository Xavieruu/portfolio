import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Header, Clock } from "../components/controls";
import { github } from "../components/data";
export const metadata = {
  title: {
    default: "Xavier — Web & Mobile Developer",
    template: "%s — Xavier",
  },
  description:
    "Xavier Maitim, a third-year IT student at NU Manila building web and mobile applications. Explore selected projects and get in touch.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{}`,
          }}
        />
      </head>
      <body>
        <div className="wrap">
          <Header />
          <main id="main">{children}</main>
          <footer className="flex flex-wrap justify-between gap-4">
            <span>© {new Date().getFullYear()} Xavier Maitim</span>
            <Clock />
            <a href={github}>GitHub ↗</a>
            <a href="#top">Back to top ↑</a>
          </footer>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
