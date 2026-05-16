import { motion } from "motion/react";
import { Building2, ServerCog, Code2, Workflow, FlaskConical, ShieldCheck } from "lucide-react";

const cases = [
  {
    icon: ServerCog,
    audience: "AI infrastructure startups",
    quote: "We ship 4 model upgrades a week. Halt is the only way we know which of them silently broke a customer's workflow.",
    name: "Priya M.",
    role: "Eng lead · Meridian",
  },
  {
    icon: Workflow,
    audience: "Companies building MCP servers",
    quote: "Halt's hallucinated-param detection caught three poorly-named fields in our public schema in the first hour.",
    name: "Daniel R.",
    role: "Founder · Atlas·MCP",
  },
  {
    icon: Code2,
    audience: "Agent framework developers",
    quote: "We stopped writing custom eval harnesses. Halt's reliability score is now in CI.",
    name: "Ana O.",
    role: "OSS maintainer",
  },
  {
    icon: Building2,
    audience: "Enterprise AI engineering teams",
    quote: "Before production rollout, we run every workflow through 500 stress executions. We finally have a confidence interval.",
    name: "Sam P.",
    role: "Director, Platform AI",
  },
  {
    icon: FlaskConical,
    audience: "Research teams",
    quote: "Reproducible debugging for agents was a fantasy. Now it's a CLI command.",
    name: "Dr. K. Ito",
    role: "Applied research",
  },
  {
    icon: ShieldCheck,
    audience: "AI QA + Product teams",
    quote: "Halt surfaces the failures we never would have caught in manual testing. It is genuinely a new instrument.",
    name: "Maya L.",
    role: "Head of QA",
  },
];

const UseCases = () => {
  return (
    <section className="relative py-28 md:py-36">
      <div className="mx-auto max-w-[1240px] px-6">
        <span className="label-eyebrow">§ 06 — built for</span>
        <h2 className="mt-3 max-w-3xl font-sans text-[40px] md:text-[56px] leading-[0.98] tracking-tightest text-white">
          For teams shipping{" "}
          <span className="font-display italic text-plasma-200">
            autonomous
          </span>{" "}
          workflows.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <motion.figure
              key={c.audience}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-ink-800/55 p-6 backdrop-blur transition-colors hover:border-plasma-300/30"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-plasma-200">
                  <c.icon className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-300/70">
                  {c.audience}
                </span>
              </div>
              <blockquote className="mt-5 font-display text-[22px] leading-snug text-white">
                "<span className="italic">{c.quote}</span>"
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between text-[12px] text-ink-200/70">
                <span>{c.name}</span>
                <span className="font-mono text-[10.5px] tracking-wider text-ink-300/60">
                  {c.role}
                </span>
              </figcaption>

              {/* decorative corner */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-plasma-500/10 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
