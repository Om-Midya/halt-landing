import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const runs = [
  { id: "run.01", path: "create_ticket → assign_user → send_email",         outcome: "success", tone: "ok" },
  { id: "run.02", path: "create_ticket → assign_user(uid) → ✗",             outcome: "hallucinated param", tone: "err" },
  { id: "run.03", path: "create_ticket → assign_user → retry → send_email", outcome: "success (1 retry)",   tone: "warn" },
  { id: "run.04", path: "create_ticket → ✗",                                outcome: "infinite retry loop", tone: "err" },
  { id: "run.05", path: "create_ticket → assign_user → send_email",         outcome: "success",             tone: "ok" },
];

const toneClass: Record<string, string> = {
  ok:   "text-signal-ok bg-signal-ok/10 ring-signal-ok/30",
  warn: "text-signal-warn bg-signal-warn/10 ring-signal-warn/30",
  err:  "text-signal-err bg-signal-err/10 ring-signal-err/30",
};

const NonDeterminism = () => {
  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-5">
            <span className="label-eyebrow">§ 01 — the problem</span>
            <h2 className="mt-4 font-sans text-[40px] md:text-[56px] leading-[0.98] tracking-tightest text-white">
              Same input.
              <br />
              <span className="font-display italic text-plasma-200">Five different</span>
              <br />
              outcomes.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-200/75">
              Traditional QA assumed{" "}
              <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-plasma-200">
                input A → output B
              </code>
              . Agents don't. The same prompt can pick the wrong tool, invent
              parameters, retry forever, or quietly succeed for the wrong
              reason. You can't observe this with logs. You have to{" "}
              <em className="font-display italic text-white">provoke</em> it.
            </p>

            <div className="mt-8 flex items-center gap-3 font-mono text-[12px] text-ink-300/70">
              <span>halt run --task='create ticket' --n=5</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>

          <div className="col-span-12 md:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/60 backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="label-eyebrow">workflow.runs / 5</span>
                <span className="font-mono text-[11px] text-ink-300/60">variance 0.42</span>
              </div>
              <ul className="divide-y divide-white/5">
                {runs.map((r, i) => (
                  <motion.li
                    key={r.id}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="grid grid-cols-[80px_1fr_auto] items-center gap-4 px-4 py-4 font-mono text-[12.5px]"
                  >
                    <span className="text-ink-300/50">{r.id}</span>
                    <span className="truncate text-ink-100">{r.path}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10.5px] uppercase tracking-wider ring-1 ${toneClass[r.tone]}`}>
                      {r.outcome}
                    </span>
                  </motion.li>
                ))}
              </ul>
              <div className="grid grid-cols-3 divide-x divide-white/5 border-t border-white/10 bg-white/[0.02] text-center">
                <Cell big="3 / 5" small="success rate" />
                <Cell big="1" small="hallucination" tone="warn" />
                <Cell big="∞" small="retry loop"   tone="err" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Cell = ({ big, small, tone }: { big: string; small: string; tone?: "warn" | "err" }) => (
  <div className="px-4 py-4">
    <div className={`font-display text-[28px] leading-none ${tone === "err" ? "text-signal-err" : tone === "warn" ? "text-signal-warn" : "text-white"}`}>
      {big}
    </div>
    <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-300/60">{small}</div>
  </div>
);

export default NonDeterminism;
