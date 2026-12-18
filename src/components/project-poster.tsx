import { cn } from "@/lib/utils";

/**
 * Abstract, decorative artwork for projects without screenshots. It is
 * deliberately not a fake UI: just a motif in the project's hue.
 */
export function ProjectPoster({
  slug,
  title,
  className,
  size = "md",
}: {
  slug: string;
  title: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative isolate overflow-hidden bg-hue-soft text-hue", className)}
    >
      <div className="line-grid absolute inset-0 opacity-40" />
      <Motif slug={slug} />
      <div
        className={cn(
          "absolute bottom-0 left-0 select-none font-bold leading-[0.8] tracking-[-0.07em] text-hue/90",
          size === "sm" && "p-3 text-[2.4rem]",
          size === "md" && "p-5 text-[4.5rem]",
          size === "lg" && "p-6 text-[clamp(4.5rem,11vw,10rem)] sm:p-10",
        )}
      >
        {title
          .split(/\s+/)
          .map((w) => w[0])
          .join("")
          .slice(0, size === "sm" ? 1 : 3)}
        <span className="text-ink/60">.</span>
      </div>
    </div>
  );
}

function Motif({ slug }: { slug: string }) {
  const common = "absolute inset-0 h-full w-full";
  switch (slug) {
    case "andromeda-ignite":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={common}>
          <g fill="none" stroke="currentColor" strokeOpacity="0.55">
            {[40, 75, 110, 150, 195].map((r, i) => (
              <ellipse key={r} cx="270" cy="120" rx={r * 1.25} ry={r * 0.55} transform={`rotate(-18 270 120)`} strokeDasharray={i % 2 ? "3 6" : undefined} />
            ))}
          </g>
          <circle cx="270" cy="120" r="9" fill="currentColor" />
          <circle cx="196" cy="160" r="4" fill="currentColor" />
          <circle cx="358" cy="66" r="3" fill="currentColor" />
        </svg>
      );
    case "neuroclarity":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={common}>
          <g fill="none" stroke="currentColor" strokeLinejoin="round">
            {[0, 1, 2, 3].map((row) => (
              <path
                key={row}
                strokeOpacity={0.25 + row * 0.18}
                strokeWidth={row === 3 ? 2 : 1.2}
                d={`M0 ${70 + row * 38} ${Array.from({ length: 20 }, (_, i) => {
                  const x = (i + 1) * 20;
                  const spike = (i + row * 3) % 7 === 3 ? -34 : (i + row) % 5 === 1 ? 14 : (i % 2 ? -6 : 5);
                  return `L${x} ${70 + row * 38 + spike}`;
                }).join(" ")}`}
              />
            ))}
          </g>
        </svg>
      );
    case "networks-and-security": {
      const nodes = [
        [70, 60], [180, 40], [300, 70], [360, 150], [250, 150], [130, 140], [60, 200], [200, 230], [330, 240],
      ];
      const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [5, 6], [6, 7], [7, 4], [7, 8], [8, 3], [1, 4]];
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={common}>
          <g stroke="currentColor" strokeOpacity="0.5">
            {edges.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} strokeDasharray={a === 4 ? "4 5" : undefined} />
            ))}
          </g>
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 4 ? 9 : 5} fill={i === 4 ? "currentColor" : "var(--background)"} stroke="currentColor" strokeWidth="1.5" />
          ))}
        </svg>
      );
    }
    default:
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={common}>
          <g fill="currentColor" fillOpacity="0.35">
            {Array.from({ length: 10 }, (_, r) =>
              Array.from({ length: 14 }, (_, c) => <circle key={`${r}-${c}`} cx={c * 30 + 15} cy={r * 30 + 15} r={(r + c) % 4 === 0 ? 3 : 1.4} />),
            )}
          </g>
        </svg>
      );
  }
}
