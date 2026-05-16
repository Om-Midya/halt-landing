import { motion } from "motion/react";
import {
  Telescope, Gauge, Layers,
  Repeat, Bug, Beaker, Network, Cpu, Wand2,
} from "lucide-react";

type F = {
  icon: any;
  title: string;
  body: string;
  hint: string;
};

const features: F[] = [
  {
    icon: Telescope,
    title: "Trace every tool call",
    body: "Step-level recording of inputs, outputs, latency, retries, token usage, timestamps. Replay any run frame-by-frame.",
    hint: "12 fields per step",
  },
  {
    icon: Gauge,
    title: "Reliability scoring",
    body: "Run a workflow N times. We score it on success rate, variance, tool stability, retry behavior and failure frequency.",
    hint: "0.0 — 1.0",
  },
  {
    icon: Wand2,
    title: "Hallucinated parameter detection",
    body: "We diff every argument against the tool's schema. Agent invented `uid` instead of `user_id`? You'll see it in red.",
    hint: "schema-aware",
  },
  {
    icon: Bug,
    title: "Failure diagnostics",
    body: "Classifies failures: invalid params, missing args, schema mismatch, context loss, infinite retry, workflow abandonment.",
    hint: "8 failure modes",
  },
  {
    icon: Repeat,
    title: "Workflow replay",
    body: "Reproduce a failing run deterministically with cached tool responses. Bisect across model versions, prompts, schemas.",
    hint: "deterministic mode",
  },
  {
    icon: Network,
    title: "Multi-run variance",
    body: "Statistical comparison across hundreds of executions. Identify which step is the source of unpredictability.",
    hint: "p50 / p95 / p99",
  },
  {
    icon: Cpu,
    title: "MCP-native",
    body: "Point Halt at any MCP-compatible tool catalog. We introspect schemas, generate edge-case fuzz inputs, surface fragile descriptions.",
    hint: "auto-introspect",
  },
  {
    icon: Beaker,
    title: "Recommendation engine",
    body: "Concrete fixes: rename ambiguous fields, add enum constraints, embed parameter examples, simplify multi-step flows.",
    hint: "actionable",
  },
  {
    icon: Layers,
    title: "Workflow builder",
    body: "Stitch tasks into multi-step workflows in a visual canvas — or define them in YAML. Both compile to the same trace graph.",
    hint: "yaml + canvas",
  },
];

const Features = () => {
  return (
    <section id="features" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-eyebrow">§ 02 — capabilities</span>
            <h2 className="mt-3 max-w-2xl font-sans text-[40px] md:text-[56px] leading-[0.98] tracking-tightest text-white">
              Nine instruments,
              <br />
              <span className="font-display italic text-plasma-200">one console.</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-ink-200/75">
            Every primitive your team needs to stress, trace, replay and
            diagnose autonomous workflows — without writing observability code.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className="group relative bg-ink-900/80 p-7 transition-colors hover:bg-ink-800/80"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-plasma-200 transition-colors group-hover:border-plasma-300/40 group-hover:bg-plasma-500/10">
                  <f.icon className="h-4 w-4" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-300/60">
                  {f.hint}
                </span>
              </div>
              <h3 className="mt-6 font-sans text-[19px] leading-tight tracking-tight text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-200/70">
                {f.body}
              </p>

              {/* corner mark */}
              <div className="pointer-events-none absolute right-3 top-3 font-mono text-[9px] tracking-[0.2em] text-ink-300/40">
                {String(i + 1).padStart(2, "0")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
