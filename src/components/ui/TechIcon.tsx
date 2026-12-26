import {
  siClaude,
  siClickup,
  siDocker,
  siFigma,
  siGithub,
  siGithubactions,
  siGraphql,
  siHubspot,
  siLangchain,
  siLaravel,
  siLinear,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTrello,
  siTypescript,
  siVercel,
  siZapier,
} from "simple-icons";
import { AppWindow, Bot, BrainCircuit, Cloud, DatabaseZap, FileText, Hash, Mail, ShieldCheck, Users, Webhook, type LucideIcon } from "lucide-react";

const brands: Record<string, { path: string; title: string; hex: string }> = {
  react: siReact,
  nextjs: siNextdotjs,
  typescript: siTypescript,
  tailwind: siTailwindcss,
  node: siNodedotjs,
  python: siPython,
  php: siPhp,
  laravel: siLaravel,
  postgres: siPostgresql,
  mysql: siMysql,
  mongodb: siMongodb,
  supabase: siSupabase,
  graphql: siGraphql,
  claude: siClaude,
  langchain: siLangchain,
  vercel: siVercel,
  docker: siDocker,
  githubactions: siGithubactions,
  stripe: siStripe,
  hubspot: siHubspot,
  zapier: siZapier,
  linear: siLinear,
  clickup: siClickup,
  trello: siTrello,
  github: siGithub,
  figma: siFigma,
  postman: siPostman,
};

// Brands that are not in simple-icons get a neutral glyph rather than a hand-drawn logo.
const generic: Record<string, LucideIcon> = {
  llm: BrainCircuit,
  vector: DatabaseZap,
  agent: Bot,
  cloud: Cloud,
  webhook: Webhook,
  shield: ShieldCheck,
  email: Mail,
  channel: Hash,
  people: Users,
  docs: FileText,
  browser: AppWindow,
};

// Brand colour for a logo, or null when it is too dark to read on the dark theme (it then inherits text colour).
export function brandColor(name: string): string | null {
  const hex = brands[name]?.hex;
  if (!hex) return null;
  const n = parseInt(hex, 16);
  const lum = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 70 ? null : `#${hex}`;
}

export function TechIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const brand = brands[name];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden>
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = generic[name] ?? BrainCircuit;
  return <Icon className={className} aria-hidden />;
}
