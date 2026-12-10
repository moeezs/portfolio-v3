import { ArrowUpRight } from "lucide-react";

export type RoleData = {
  image: string;
  role: string;
  place: string;
  href?: string;
  period: string;
  detail?: string;
};

export type ProjectData = {
  image: string;
  name: string;
  description: string;
  href: string;
  year: string;
  detail?: string;
};

/* hovering a row dims its siblings, mouse/trackpad only (Section wraps rows in `group/rows`) */
const ROW =
  "group flex items-center gap-5 transition-opacity duration-500 pointer-fine:group-has-[.group:hover]/rows:opacity-45 hover:opacity-100!";

/* role row */
export function RoleItem({ image, role, place, href, period, detail }: RoleData) {
  const content = (
    <>
      <RowIcon src={image} alt={place} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm text-foreground">{place}</span>
          <Meta value={period} linked={!!href} />
        </div>
        <SubLine text={role} detail={detail} />
      </div>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={ROW}>
      {content}
    </a>
  ) : (
    <div className={ROW}>{content}</div>
  );
}

/* project row */
export function ProjectItem({ image, name, description, href, year, detail }: ProjectData) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={ROW}>
      <RowIcon src={image} alt={name} />
      <div className="flex-1 min-w-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm text-foreground group-hover:text-accent transition-colors">
            {name}
          </span>
          <Meta value={year} linked />
        </div>
        <SubLine text={description} detail={detail} />
      </div>
    </a>
  );
}

/* year on the right; linked rows get a small ↗ that slides in on hover */
function Meta({ value, linked }: { value: string; linked: boolean }) {
  return (
    <span className="relative text-xs text-subtle shrink-0">
      {linked && (
        <ArrowUpRight
          aria-hidden
          strokeWidth={1.75}
          className="absolute right-full top-1/2 mr-1 size-3 -translate-y-1/2 -translate-x-0.5 opacity-0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
        />
      )}
      {value}
    </span>
  );
}

/* icon pops and tilts on hover */
function RowIcon({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="w-6 h-6 rounded-sm object-cover shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.2] group-hover:-rotate-6"
    />
  );
}

/* grey line under a row; a `detail` swaps in on hover */
function SubLine({ text, detail }: { text: string; detail?: string }) {
  const line = "[grid-area:1/1] line-clamp-1 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
  return (
    <span className="grid text-xs text-muted leading-[1.2]">
      <span className={`${line} ${detail ? "group-hover:opacity-0 group-hover:-translate-y-1 group-hover:blur-[2px]" : ""}`}>
        {text}
      </span>
      {detail && (
        <span className={`${line} opacity-0 translate-y-1 blur-[2px] group-hover:opacity-100 group-hover:translate-y-0 group-hover:blur-none`}>
          {detail}
        </span>
      )}
    </span>
  );
}
