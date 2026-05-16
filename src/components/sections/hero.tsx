import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Activity, Play, AlertTriangle, RefreshCw, CheckCircle2, XCircle } from "lucide-react";
import ShaderBackground from "@/components/ui/shader-background";

const Hero = () => {
  const reduce = useReducedMotion();

  const heroBlur = reduce ? {} : { initial: { opacity: 0, y: 22, filter: "blur(8px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" } };

  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 md:pt-40">
      {/* Shader backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0">
          <ShaderBackground className="absolute inset-0 h-[120%] w-full opacity-[0.55]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/40 via-ink-900/20 to-ink-900" />
        <div className="absolute inset-0 [mask-image:radial-gradient(80%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
      </div>

      {/* Grain */}
      <div className="grain pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto max-w-[1240px] px-6">
        {/* Status pill */}
        <motion.div
          {...heroBlur}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/10 bg-ink-900/40 px-3 py-1 backdrop-blur"
        >
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-ok opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-ok" />
          </span>
          <span className="font-mono text-[11px] tracking-wider text-ink-100/80">
            LIVE · 1,247 stress runs · 14 hallucinations caught in the last hour
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...heroBlur}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="mx-auto mt-8 max-w-[1100px] text-center font-sans text-[44px] sm:text-[64px] md:text-[88px] leading-[0.95] tracking-tightest text-white"
        >
          Detect{" "}
          <span className="font-display italic text-plasma-200">
            fragile
          </span>{" "}
          agent workflows
          <br className="hidden sm:block" />
          <span className="text-ink-300">before production deployment.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          {...heroBlur}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mx-auto mt-7 max-w-[640px] text-center text-[16px] leading-[1.55] text-ink-200/80"
        >
          Halt is the stress-tester for AI agents. It runs your workflows
          hundreds of times, traces every tool call, and tells you precisely{" "}
          <em className="font-display italic text-white">why</em> they break —
          hallucinated parameters, ambiguous schemas, infinite retries.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...heroBlur}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mx-auto mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#cta"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-white pl-5 pr-2 text-[14px] font-medium text-ink-900 transition-all hover:bg-plasma-200"
          >
            Stress-test your agent
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-900 text-white transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
          <a
            href="#trace"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-[14px] text-ink-100 backdrop-blur transition-colors hover:bg-white/[0.08]"
          >
            <Play className="h-3.5 w-3.5 text-plasma-300" />
            Watch an example trace
          </a>
        </motion.div>

        {/* Logos / social proof line */}
        <motion.div
          {...heroBlur}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mx-auto mt-10 flex flex-col items-center gap-3"
        >
          <span className="label-eyebrow">trusted by builders shipping agents at</span>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-ink-200/60">
            {["NEPTUNE LABS", "MERIDIAN AI", "SAGEFLOW", "ATLAS·MCP", "VECTORLINE", "OPENGRID"].map((n) => (
              <span key={n} className="font-mono text-[11px] tracking-[0.28em]">
                {n}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Trace terminal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative mx-auto mt-16 max-w-[1100px]"
        >
          <TraceTerminal />
        </motion.div>
      </div>
    </section>
  );
};

const traceSteps: {
  step: number;
  tool: string;
  status: "running" | "success" | "failure" | "retry";
  latency: string;
  note?: string;
}[] = [
  { step: 1, tool: "create_ticket({ title, priority })", status: "success", latency: "1.21s" },
  { step: 2, tool: "assign_user({ uid: 'a09f' })",       status: "failure", latency: "0.94s", note: "hallucinated param  ·  expected `user_id`" },
  { step: 3, tool: "assign_user({ user_id: 'a09f' })",   status: "retry",   latency: "1.04s" },
  { step: 4, tool: "send_email({ to, body })",           status: "success", latency: "1.52s" },
  { step: 5, tool: "log_event({ kind: 'completed' })",   status: "running", latency: "—" },
];

const statusMeta: Record<
  "running" | "success" | "failure" | "retry",
  { icon: any; label: string; ring: string; text: string }
> = {
  running: { icon: Activity,      label: "running",  ring: "ring-signal-info/40 bg-signal-info/10", text: "text-signal-info" },
  success: { icon: CheckCircle2,  label: "success",  ring: "ring-signal-ok/40 bg-signal-ok/10",     text: "text-signal-ok"   },
  failure: { icon: XCircle,       label: "failure",  ring: "ring-signal-err/40 bg-signal-err/10",   text: "text-signal-err"  },
  retry:   { icon: RefreshCw,     label: "retry",    ring: "ring-signal-warn/40 bg-signal-warn/10", text: "text-signal-warn" },
};

const TraceTerminal = () => {
  return (
    <div className="relative">
      {/* glow */}
      <div className="absolute -inset-6 -z-10 rounded-[28px] bg-gradient-to-b from-plasma-500/15 via-plasma-700/10 to-transparent blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/85 backdrop-blur-xl shadow-[0_30px_120px_-20px_rgba(91,33,182,0.5)]">
        {/* chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-signal-err/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-signal-warn/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-signal-ok/70" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-300/70">
              run 04 / 05  ·  workflow:create_and_notify_ticket
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-ink-300/70">
            <AlertTriangle className="h-3 w-3 text-signal-warn" />
            <span className="text-signal-warn">2 anomalies</span>
            <span className="text-ink-300/40">·</span>
            <span>p95 1.41s</span>
          </div>
        </div>

        {/* trace body */}
        <div className="grid grid-cols-12 divide-x divide-white/5">
          {/* Left: step list */}
          <div className="col-span-12 md:col-span-7">
            <ul className="divide-y divide-white/5 font-mono text-[12.5px]">
              {traceSteps.map((s, i) => {
                const meta = statusMeta[s.status];
                const Icon = meta.icon;
                return (
                  <motion.li
                    key={s.step}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: 0.6 + i * 0.12, duration: 0.4 }}
                    className="grid grid-cols-[40px_24px_1fr_70px] items-center gap-3 px-4 py-3 transition-colors hover:bg-white/[0.02]"
                  >
                    <span className="text-ink-300/50">
                      step.{String(s.step).padStart(2, "0")}
                    </span>
                    <span className={`grid h-5 w-5 place-items-center rounded-full ring-1 ${meta.ring} ${meta.text}`}>
                      <Icon className={`h-3 w-3 ${s.status === "running" ? "animate-pulse" : ""} ${s.status === "retry" ? "animate-spin" : ""}`} />
                    </span>
                    <span className="truncate text-ink-100">
                      {s.tool}
                      {s.note && (
                        <span className="ml-3 text-ink-400/70">// {s.note}</span>
                      )}
                    </span>
                    <span className="text-right text-ink-300/70">{s.latency}</span>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Right: summary panel */}
          <div className="col-span-12 md:col-span-5 bg-gradient-to-b from-white/[0.02] to-transparent">
            <div className="grid grid-cols-2 divide-x divide-white/5 border-b border-white/5">
              <Stat label="success rate" value="68%" hint="↓ 12% vs. prev" tone="warn" />
              <Stat label="avg latency"  value="1.14s" hint="p95 1.41s" />
            </div>
            <div className="p-4">
              <div className="label-eyebrow mb-3">recommendation engine</div>
              <p className="text-[13px] leading-relaxed text-ink-100/90">
                Step 2 hallucinated{" "}
                <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-plasma-200">
                  uid
                </code>{" "}
                instead of{" "}
                <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-plasma-200">
                  user_id
                </code>
                . Add an explicit example to the tool description to lower
                parameter drift by{" "}
                <span className="text-signal-ok">~38%</span>.
              </p>

              <button className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 text-[12px] text-ink-100 transition-colors hover:bg-white/[0.08]">
                Apply patch
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* footer ticker */}
        <div className="relative overflow-hidden border-t border-white/10 bg-ink-900/50">
          <div className="flex w-max animate-ticker gap-10 whitespace-nowrap px-4 py-2 font-mono text-[11px] text-ink-300/60">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              [
                "tokens.in 2,431",
                "tokens.out 1,189",
                "tool.calls 5",
                "retries 1",
                "context.window 18%",
                "cost $0.0042",
                "variance 0.21",
                "stability.score 0.79",
                "tokens.in 2,431",
                "tokens.out 1,189",
                "tool.calls 5",
              ].map((t, i) => (
                <span key={`${k}-${i}`}>· {t}</span>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Stat = ({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: string;
  hint: string;
  tone?: "default" | "warn";
}) => (
  <div className="px-4 py-3.5">
    <div className="label-eyebrow">{label}</div>
    <div className={`mt-1 font-display text-[34px] leading-none tracking-tight ${tone === "warn" ? "text-signal-warn" : "text-white"}`}>
      {value}
    </div>
    <div className="mt-1 font-mono text-[11px] text-ink-300/60">{hint}</div>
  </div>
);

export default Hero;
