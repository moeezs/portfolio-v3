import { PROJECTS, CURRENT_ROLES, PREVIOUS_ROLES } from "./data2";
import ExpandableList from "@/components/expandable-list";
import LocalTime from "@/components/local-time";
import FilmThumb from "@/components/film-thumb";
import CopyEmail from "@/components/copy-email";
import { RoleItem, ProjectItem } from "@/components/rows";
import { getLastWatched, getWeather, type Mood } from "@/lib/live";

export const revalidate = 1800; // refresh weather + letterboxd every 30 min

const LINKS = [
  { label: "github", href: "https://github.com/moeezs" },
  { label: "linkedin", href: "https://linkedin.com/in/abdulmoeezshaikh" },
  { label: "instagram", href: "https://instagram.com/abdul_moeez_shaikh" },
];

/* faint glow from the top + accent color, following mississauga's weather */
const TINT: Record<Mood, { glow: string; accent?: string }> = {
  "clear-day": { glow: "rgb(255 196 140 / 0.14)", accent: "#d6bc9c" },
  "clear-night": { glow: "rgb(120 140 220 / 0.13)", accent: "#b8bcd0" },
  cloudy: { glow: "rgb(200 200 205 / 0.08)" },
  fog: { glow: "rgb(220 220 215 / 0.11)" },
  rain: { glow: "rgb(110 150 200 / 0.14)", accent: "#a8b8c8" },
  snow: { glow: "rgb(210 225 245 / 0.13)", accent: "#c8d0dc" },
  storm: { glow: "rgb(150 120 200 / 0.13)", accent: "#b8a8c8" },
};

/* footer link: underline draws in from the left */
const FOOTER_LINK =
  "relative hover:text-foreground transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-current after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100";

export default async function Home() {
  const [weather, film] = await Promise.all([getWeather(), getLastWatched()]);
  const tint = weather && TINT[weather.mood];

  return (
    <div
      style={tint ? ({ "--glow": tint.glow, "--accent": tint.accent } as React.CSSProperties) : undefined}
      className="min-h-screen bg-background text-foreground flex items-center py-10 md:py-12 md:text-[114%] before:fixed before:inset-0 before:pointer-events-none before:bg-[radial-gradient(ellipse_100%_65%_at_50%_-15%,var(--glow,transparent),transparent_70%)]"
    >
      <main className="relative w-full max-w-lg px-8 mx-auto md:max-w-xl md:px-10">
        {/* intro */}
        <div className="mb-5 md:mb-7 flex items-end justify-between gap-4">
          <div>
            <Name />
            <p className="text-sm text-muted mt-1">software engineer</p>
          </div>
          <div className="flex items-end gap-3">
            <LocalTime weather={weather} />
            {film && <FilmThumb film={film} />}
          </div>
        </div>

        <Section title="currently">
          <ExpandableList limit={Infinity}>
            {CURRENT_ROLES.map((r) => <RoleItem key={r.place} {...r} />)}
          </ExpandableList>
        </Section>

        <Section title="previously">
          <ExpandableList>
            {PREVIOUS_ROLES.map((r) => <RoleItem key={r.place} {...r} />)}
          </ExpandableList>
        </Section>

        <Section title="projects">
          <ExpandableList>
            {[...PROJECTS].reverse().map((p) => <ProjectItem key={p.name} {...p} />)}
          </ExpandableList>
        </Section>

        {/* footer */}
        <div className="pt-3 border-t border-subtle/30 flex items-center gap-5 text-xs text-muted">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={FOOTER_LINK}>
              {l.label}
            </a>
          ))}
          <CopyEmail email="shaika97@mcmaster.ca" className={FOOTER_LINK} />
        </div>
      </main>
    </div>
  );
}

/* section wrapper */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3 md:mb-5">
      <p className="text-xs text-muted mb-2 md:mb-3 font-medium">{title}</p>
      <div className="group/rows pl-3 border-l border-subtle/40">{children}</div>
    </div>
  );
}

/* "moeez" -> "abdul moeez shaikh" on hover/focus; the underline stretches with it */
function Name() {
  return (
    <h1
      tabIndex={0}
      className="group/name relative w-fit cursor-default text-xl font-medium text-foreground outline-none after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-subtle/60 after:transition-colors after:duration-500 hover:after:bg-muted focus:after:bg-muted"
    >
      <Reveal>abdul&nbsp;</Reveal>
      moeez
      <Reveal>&nbsp;shaikh</Reveal>
    </h1>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-grid grid-cols-[0fr] opacity-0 blur-[2px] transition-[grid-template-columns,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/name:grid-cols-[1fr] group-hover/name:opacity-100 group-hover/name:blur-none group-focus/name:grid-cols-[1fr] group-focus/name:opacity-100 group-focus/name:blur-none">
      <span className="overflow-hidden whitespace-nowrap">{children}</span>
    </span>
  );
}
