/** Hue family for each project slug (see .hue-* in globals.css). */
const projectHues: Record<string, string> = {
  neuroinsight: "hue-teal",
  outbox: "hue-orange",
  "andromeda-ignite": "hue-blue",
  neuroclarity: "hue-green",
  "networks-and-security": "hue-rose",
};

const cycle = ["hue-teal", "hue-orange", "hue-blue", "hue-green", "hue-rose"];

export function projectHue(slug: string, index = 0): string {
  return projectHues[slug] ?? cycle[index % cycle.length];
}

export function cycleHue(index: number): string {
  return cycle[index % cycle.length];
}
