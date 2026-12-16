import {
  SiAndroid,
  SiAndroidstudio,
  SiCss,
  SiDart,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import {
  AudioLines,
  ChartSpline,
  CloudSun,
  Database,
  HardDrive,
  Layers,
  MapPin,
  Network,
  Plug,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";
import type { ElementType } from "react";

const tools: Record<string, [ElementType, string?]> = {
  HTML: [SiHtml5, "#e34f26"],
  CSS: [SiCss, "#8662dc"],
  JavaScript: [SiJavascript, "#eaba12"],
  TypeScript: [SiTypescript, "#3178c6"],
  React: [SiReact, "#19add2"],
  "Next.js": [SiNextdotjs],
  "Tailwind CSS": [SiTailwindcss, "#06abc6"],
  Java: [FaJava, "#e05a34"],
  Android: [SiAndroid, "#32b973"],
  "Android Studio": [SiAndroidstudio, "#44af75"],
  Flutter: [SiFlutter, "#28a8ea"],
  Dart: [SiDart, "#168ac8"],
  Firebase: [SiFirebase, "#ef8a15"],
  "SQL Server": [Database, "#df4951"],
  SQLite: [SiSqlite, "#4094bd"],
  Git: [SiGit, "#ed5538"],
  "Vercel Functions": [SiVercel],
  "Gemini API": [Sparkles, "#7885fa"],
  "Web Storage": [HardDrive],
  "HTML Audio": [AudioLines],
  "Open-Meteo": [CloudSun, "#409bd9"],
  Riverpod: [Waves, "#397edc"],
  Dio: [Network],
  fl_chart: [ChartSpline, "#37af84"],
  Geolocator: [MapPin],
  SharedPreferences: [HardDrive],
  JDBC: [Plug],
  "Material Design": [Layers, "#8b72cc"],
  SoundPool: [AudioLines],
  Sodium: [ShieldCheck],
};
export function Stack({
  items,
  compact = false,
}: {
  items: string[];
  compact?: boolean;
}) {
  return (
    <ul className={"stack" + (compact ? " compact" : "")}>
      {items.map((name) => {
        const [Icon, color] = tools[name] ?? [Layers];
        return (
          <li key={name}>
            <Icon size={compact ? 16 : 21} color={color} aria-hidden="true" />
            {name}
          </li>
        );
      })}
    </ul>
  );
}
export function Skills() {
  return (
    <div className="skills">
      {Object.entries({
        Web: [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
        ],
        Mobile: ["Flutter", "Dart", "Java", "Android", "Android Studio"],
        "Data & tools": ["Firebase", "SQL Server", "SQLite", "Git"],
      }).map(([group, items]) => (
        <div key={group}>
          <h4>{group}</h4>
          <Stack items={items} />
        </div>
      ))}
    </div>
  );
}
