import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon, brandColor } from "@/components/ui/TechIcon";

const rows: { area: string; note: string; tools: { label: string; icon: string }[] }[] = [
  {
    area: "Project management",
    note: "Pick one. Everything lives on one shared board.",
    tools: [
      { label: "Linear", icon: "linear" },
      { label: "ClickUp", icon: "clickup" },
      { label: "Trello", icon: "trello" },
    ],
  },
  {
    area: "Communication",
    note: "Email plus Slack or Teams, with scheduled calls for decisions.",
    tools: [
      { label: "Email", icon: "email" },
      { label: "Slack", icon: "channel" },
      { label: "Teams", icon: "people" },
    ],
  },
  {
    area: "Code",
    note: "Protected main branch and pull-request reviews.",
    tools: [{ label: "GitHub", icon: "github" }],
  },
  {
    area: "Design & requirements",
    note: "Designs in Figma, requirements in a shared document space.",
    tools: [
      { label: "Figma", icon: "figma" },
      { label: "Shared docs", icon: "docs" },
    ],
  },
  {
    area: "QA",
    note: "Automated tests where they pay off, and a release checklist.",
    tools: [
      { label: "Browser testing", icon: "browser" },
      { label: "Postman", icon: "postman" },
    ],
  },
];

export function Toolset() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Toolset</Eyebrow>
          <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
            Tools that fit <span className="text-fg-dim lg:block">your team.</span>
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-fg-muted">
            We adapt to how you already work. If you don&apos;t have a setup yet, this is our default.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="divide-y divide-line rounded-3xl border border-line bg-ink-900 px-5 sm:px-7">
            {rows.map((r) => (
              <div key={r.area} className="grid gap-x-6 gap-y-3 py-5 md:grid-cols-[1fr_auto] md:items-center">
                <dt>
                  <span className="block text-[17px] font-semibold tracking-tight text-fg">{r.area}</span>
                  <span className="mt-1 block text-[14.5px] leading-relaxed text-fg-muted">{r.note}</span>
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2 md:justify-end">
                    {r.tools.map((t) => {
                      const color = brandColor(t.icon);
                      return (
                        <li
                          key={t.label}
                          className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-line-strong bg-fg/[0.04] px-3 py-2 text-sm font-medium text-fg"
                        >
                          <span style={color ? { color } : undefined}>
                            <TechIcon name={t.icon} />
                          </span>
                          {t.label}
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
