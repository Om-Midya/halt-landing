import { Github, Twitter, Linkedin } from "lucide-react";
import BrandMark from "@/components/ui/brand-mark";

const columns: { title: string; links: string[] }[] = [
  { title: "Product",  links: ["Trace logging", "Reliability scoring", "Workflow replay", "MCP integration", "Roadmap"] },
  { title: "Builders", links: ["Docs", "CLI reference", "OSS core", "Schema validators", "Examples"] },
  { title: "Company",  links: ["About", "Blog", "Customers", "Pricing", "Careers"] },
  { title: "Legal",    links: ["Security", "Privacy", "Terms", "Trust center", "Status"] },
];

const SiteFooter = () => {
  return (
    <footer className="relative border-t border-white/10 bg-ink-900/80">
      <div className="mx-auto max-w-[1240px] px-6 py-16">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-4">
            <BrandMark />
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-ink-200/70">
              Halt is the stress-tester for AI agents. Stress, trace, replay,
              and diagnose autonomous workflows before they reach production.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ink-200 transition-colors hover:bg-white/[0.1] hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title} className="col-span-6 md:col-span-2">
              <div className="label-eyebrow">{c.title}</div>
              <ul className="mt-4 space-y-2.5 text-[13px] text-ink-100/85">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-white">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* big wordmark */}
        <div className="mt-20 select-none overflow-hidden">
          <h2 className="font-display text-[clamp(90px,18vw,260px)] leading-[0.85] tracking-tightest text-white/[0.06]">
            halt<span className="italic text-plasma-300/30">.</span>
          </h2>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] tracking-wider text-ink-300/60 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} · halt labs · made for non-deterministic systems</span>
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-ok opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-ok" />
              </span>
              all systems operational
            </span>
            <span>·</span>
            <span>v0.1.4 — build sha 7a91c2e</span>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
