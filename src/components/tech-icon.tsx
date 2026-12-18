import type { SimpleIcon } from "simple-icons";
import {
  siAuth0,
  siCss,
  siDocker,
  siElasticsearch,
  siExpress,
  siFastapi,
  siFlask,
  siGit,
  siGithub,
  siGoogle,
  siHtml5,
  siJavascript,
  siKeras,
  siLinux,
  siMongodb,
  siMysql,
  siNodedotjs,
  siNumpy,
  siOpencv,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPython,
  siPytorch,
  siReact,
  siReactquery,
  siRedis,
  siScikitlearn,
  siSqlalchemy,
  siSqlite,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVite,
  siVitest,
  siZod,
} from "simple-icons";
import {
  Binary,
  Boxes,
  BrainCircuit,
  Cable,
  Code2,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  ListChecks,
  Mail,
  MessageSquare,
  Network,
  Repeat,
  ServerCog,
  Shapes,
  TestTube2,
  Timer,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Lucide = React.ComponentType<{ className?: string; strokeWidth?: number }>;

/**
 * Technology name → brand mark. Names are matched case-insensitively on
 * their leading word(s), so "Node.js 22" and "scikit-learn (RBF SVM)" resolve.
 * Technologies without a legitimate public mark get a neutral glyph.
 */
const brands: [RegExp, SimpleIcon][] = [
  [/^python/i, siPython],
  [/^javascript/i, siJavascript],
  [/^typescript/i, siTypescript],
  [/^java$/i, siOpenjdk],
  [/^fastapi/i, siFastapi],
  [/^flask/i, siFlask],
  [/^node(\.js)?/i, siNodedotjs],
  [/^express/i, siExpress],
  [/^react(\.js| 19)?$/i, siReact],
  [/^html/i, siHtml5],
  [/^css/i, siCss],
  [/^postgres/i, siPostgresql],
  [/^mysql/i, siMysql],
  [/^sqlite/i, siSqlite],
  [/^mongodb/i, siMongodb],
  [/^sqlalchemy/i, siSqlalchemy],
  [/^prisma/i, siPrisma],
  [/^pytorch/i, siPytorch],
  [/^tensorflow/i, siTensorflow],
  [/^keras/i, siKeras],
  [/^scikit/i, siScikitlearn],
  [/^opencv/i, siOpencv],
  [/^numpy/i, siNumpy],
  [/^redis/i, siRedis],
  [/^git$/i, siGit],
  [/^github/i, siGithub],
  [/^docker/i, siDocker],
  [/^linux/i, siLinux],
  [/^elasticsearch/i, siElasticsearch],
  [/^zod/i, siZod],
  [/^vite$/i, siVite],
  [/^vitest/i, siVitest],
  [/^tailwind/i, siTailwindcss],
  [/^tanstack/i, siReactquery],
  [/^google oauth/i, siGoogle],
  [/^auth0/i, siAuth0],
];

const glyphs: [RegExp, Lucide][] = [
  [/^sql$/i, Database],
  [/^rest api/i, Cable],
  [/^api integration/i, Cable],
  [/^oauth/i, KeyRound],
  [/^bullmq/i, Repeat],
  [/^background job/i, Timer],
  [/^nodemailer/i, Mail],
  [/^vs code/i, Code2],
  [/^resnet/i, Layers],
  [/^svm/i, Shapes],
  [/^deep learning/i, BrainCircuit],
  [/^dsa/i, Binary],
  [/^oop/i, Boxes],
  [/^dbms/i, Database],
  [/^sdlc/i, Workflow],
  [/^slack/i, MessageSquare],
  [/^playwright/i, TestTube2],
  [/^alembic/i, GitBranch],
  [/^sqlite \/ mysql/i, Database],
  [/^docker compose/i, ServerCog],
  [/^network/i, Network],
  [/^test/i, ListChecks],
];

export function findBrand(name: string): SimpleIcon | undefined {
  return brands.find(([re]) => re.test(name.trim()))?.[1];
}

/** A brand colour that stays legible on both themes, or undefined for near-black/near-white marks. */
function legibleHex(hex: string): string | undefined {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.18 || lum > 0.85 ? undefined : `#${hex}`;
}

/**
 * Monochrome by default; takes the brand colour when an ancestor with the
 * `group/tech` class is hovered.
 */
export function TechIcon({ name, className }: { name: string; className?: string }) {
  const brand = findBrand(name);
  if (brand) {
    const color = legibleHex(brand.hex);
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn("size-5 shrink-0 fill-current transition-colors duration-300", color && "group-hover/tech:fill-[var(--brand)]", className)}
        style={color ? ({ "--brand": color } as React.CSSProperties) : undefined}
      >
        <path d={brand.path} />
      </svg>
    );
  }
  const Glyph = glyphs.find(([re]) => re.test(name.trim()))?.[1] ?? Code2;
  return <Glyph aria-hidden="true" strokeWidth={1.6} className={cn("size-5 shrink-0", className)} />;
}
