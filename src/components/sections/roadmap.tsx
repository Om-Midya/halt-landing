import { motion } from "motion/react";

const phases = [
  {
    id: "Phase 01",
    title: "Foundation",
    period: "Now",
    state: "shipping",
    items: ["Workflow tracing", "Reliability testing", "Failure diagnostics", "Hallucinated param detection"],
  },
  {
    id: "Phase 02",
    title: "Ecosystem",
    period: "Q3",
    state: "in build",
    items: ["MCP-native integrations", "Multi-agent testing", "Advanced evals", "Sandbox environments"],
  },
  {
    id: "Phase 03",
    title: "Enterprise",
    period: "Q4 → '27",
    state: "planned",
    items: ["CI/CD integrations", "Enterprise governance", "Security policies", "Automatic workflow fuzzing"],
  },
];

const stateColor: Record<string, string> = {
  "shipping": "text-signal-ok bg-signal-ok/10 ring-signal-ok/30",
  "in build": "text-signal-warn bg-signal-warn/10 ring-signal-warn/30",
  "planned":  "text-ink-300/80 bg-white/[0.04] ring-white/15",
};

const Roadmap = () => {
  return (
    <section id="roadmap" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-eyebrow">§ 07 — roadmap</span>
            <h2 className="mt-3 font-sans text-[40px] md:text-[56px] leading-[0.98] tracking-tightest text-white">
              From reliability
              <br />
              <span className="font-display italic text-plasma-200">
                infrastructure
              </span>{" "}
              to agent-native CI.
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-ink-200/75">
            Halt's narrow ICP today — AI infra teams — is a wedge into a
            broader category: the testing & evaluation layer for autonomous
            software.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {phases.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/55 p-6 backdrop-blur"
            >
              {/* number watermark */}
              <span className="pointer-events-none absolute -right-6 -top-10 font-display text-[140px] leading-none text-white/[0.04] select-none">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-300/70">
                  {p.id} · {p.period}
                </span>
                <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ring-1 ${stateColor[p.state]}`}>
                  {p.state}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[36px] leading-none tracking-tight text-white">
                {p.title}
              </h3>

              <ul className="mt-6 space-y-2">
                {p.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-[13px] text-ink-100/85">
                    <span className="h-1 w-1 rounded-full bg-plasma-300" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
