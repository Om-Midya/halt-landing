import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Play, Pause, RotateCcw, ChevronRight, AlertTriangle,
  CheckCircle2, XCircle, RefreshCw, Activity, Clock,
} from "lucide-react";

type Step = {
  id: number;
  tool: string;
  call: string;
  status: "queued" | "running" | "success" | "failure" | "retry";
  latencyMs?: number;
  note?: string;
  branch?: "main" | "retry";
};

// Two parallel runs visualized side by side
const seedTimeline: Step[] = [
  { id: 1, tool: "create_ticket",       call: "create_ticket({ title, priority })",        status: "queued" },
  { id: 2, tool: "assign_user",         call: "assign_user({ uid: 'a09f' })",              status: "queued", note: "hallucinated param" },
  { id: 3, tool: "assign_user",         call: "assign_user({ user_id: 'a09f' })",          status: "queued", branch: "retry" },
  { id: 4, tool: "notify_slack",        call: "notify_slack({ channel, body })",           status: "queued" },
  { id: 5, tool: "create_calendar_evt", call: "create_calendar_evt({ when, attendees })",  status: "queued" },
  { id: 6, tool: "log_completion",      call: "log_completion({ ok: true })",              status: "queued" },
];

const statusIcon: Record<Step["status"], any> = {
  queued:  Clock,
  running: Activity,
  success: CheckCircle2,
  failure: XCircle,
  retry:   RefreshCw,
};

const statusColor: Record<Step["status"], string> = {
  queued:  "text-ink-300/60 ring-white/10 bg-white/[0.04]",
  running: "text-signal-info ring-signal-info/40 bg-signal-info/10",
  success: "text-signal-ok ring-signal-ok/40 bg-signal-ok/10",
  failure: "text-signal-err ring-signal-err/40 bg-signal-err/10",
  retry:   "text-signal-warn ring-signal-warn/40 bg-signal-warn/10",
};

const sequence: Array<{ id: number; status: Step["status"]; latencyMs: number }> = [
  { id: 1, status: "running", latencyMs: 0    },
  { id: 1, status: "success", latencyMs: 1210 },
  { id: 2, status: "running", latencyMs: 0    },
  { id: 2, status: "failure", latencyMs: 940  },
  { id: 3, status: "running", latencyMs: 0    },
  { id: 3, status: "retry",   latencyMs: 1040 },
  { id: 4, status: "running", latencyMs: 0    },
  { id: 4, status: "success", latencyMs: 1520 },
  { id: 5, status: "running", latencyMs: 0    },
  { id: 5, status: "success", latencyMs: 980  },
  { id: 6, status: "running", latencyMs: 0    },
  { id: 6, status: "success", latencyMs: 410  },
];

const TraceDemo = () => {
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  // advance every 900ms when playing, loop
  useEffect(() => {
    if (!playing) return;
    const i = setInterval(() => setTick((t) => (t + 1) % (sequence.length + 4)), 900);
    return () => clearInterval(i);
  }, [playing]);

  const steps: Step[] = useMemo(() => {
    const acc = seedTimeline.map((s) => ({ ...s }));
    for (let i = 0; i < Math.min(tick, sequence.length); i++) {
      const ev = sequence[i];
      const target = acc.find((s) => s.id === ev.id);
      if (target) {
        target.status = ev.status;
        if (ev.latencyMs > 0) target.latencyMs = ev.latencyMs;
      }
    }
    return acc;
  }, [tick]);

  const stats = useMemo(() => {
    const done = steps.filter((s) => s.status === "success" || s.status === "failure" || s.status === "retry");
    const ok = steps.filter((s) => s.status === "success").length;
    const fail = steps.filter((s) => s.status === "failure").length;
    const totalLat = done.reduce((a, s) => a + (s.latencyMs ?? 0), 0);
    return {
      progress: Math.min(100, (done.length / steps.length) * 100),
      ok,
      fail,
      avgLat: done.length ? totalLat / done.length : 0,
    };
  }, [steps]);

  return (
    <section id="trace" className="relative py-28 md:py-40">
      {/* faint shader echo */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(40%_60%_at_50%_0%,rgba(124,58,237,0.18),transparent_70%)]" />

      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-5">
            <span className="label-eyebrow">§ 03 — live trace</span>
            <h2 className="mt-3 font-sans text-[40px] md:text-[56px] leading-[0.98] tracking-tightest text-white">
              Watch a workflow
              <br />
              <span className="font-display italic text-plasma-200">come apart</span>
              <br />
              in real time.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-200/75">
              Each step records its inputs, outputs, latency, retries and token
              spend. Halt overlays the schema, flags drift, and surfaces a
              human-readable diagnostic the moment anything goes sideways.
            </p>

            <div className="mt-8 flex items-center gap-2">
              <button
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-[13px] text-ink-100 transition-colors hover:bg-white/[0.08]"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? "Pause" : "Play"}
              </button>
              <button
                onClick={() => setTick(0)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-transparent px-4 text-[13px] text-ink-200 transition-colors hover:bg-white/[0.06]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay
              </button>
            </div>

            <ul className="mt-10 space-y-3 font-mono text-[12px] text-ink-200/80">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-signal-ok" />
                <span>success — call returned a valid result</span>
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="h-3.5 w-3.5 text-signal-err" />
                <span>failure — schema mismatch, hallucinated arg, or error</span>
              </li>
              <li className="flex items-center gap-2">
                <RefreshCw className="h-3.5 w-3.5 text-signal-warn" />
                <span>retry — corrected and re-issued by the agent loop</span>
              </li>
              <li className="flex items-center gap-2">
                <Activity className="h-3.5 w-3.5 text-signal-info" />
                <span>running — currently executing</span>
              </li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/70 backdrop-blur-xl">
              {/* header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-5 py-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-plasma-500/20 ring-1 ring-plasma-300/30">
                    <span className="h-2 w-2 rounded-full bg-plasma-300 animate-pulse-dot" />
                  </span>
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.22em] text-ink-100">
                    workflow.run / sample
                  </span>
                </div>
                <span className="font-mono text-[11px] text-ink-300/70">
                  tick {String(Math.min(tick, sequence.length)).padStart(2, "0")} / {sequence.length}
                </span>
              </div>

              {/* progress */}
              <div className="relative h-[3px] w-full bg-white/[0.04]">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-plasma-300 via-plasma-200 to-white"
                  initial={false}
                  animate={{ width: `${stats.progress}%` }}
                  transition={{ type: "spring", stiffness: 80, damping: 20 }}
                />
              </div>

              {/* canvas: graph */}
              <div className="grid grid-cols-12 gap-0">
                <div className="col-span-12 md:col-span-8 border-r border-white/5">
                  <ol className="relative px-6 py-6">
                    <span className="absolute left-[42px] top-7 bottom-7 w-px bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
                    {steps.map((s, i) => {
                      const Icon = statusIcon[s.status];
                      return (
                        <li key={s.id} className="relative grid grid-cols-[28px_1fr_auto] items-center gap-3 py-2.5">
                          <motion.span
                            layout
                            className={`relative z-10 grid h-7 w-7 place-items-center rounded-full ring-1 ${statusColor[s.status]}`}
                          >
                            <Icon className={`h-3.5 w-3.5 ${s.status === "running" ? "animate-pulse" : ""} ${s.status === "retry" ? "animate-spin" : ""}`} />
                          </motion.span>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] text-ink-300/60">step.{String(s.id).padStart(2, "0")}</span>
                              {s.branch === "retry" && (
                                <span className="rounded-full bg-signal-warn/10 px-1.5 py-[1px] font-mono text-[9.5px] uppercase tracking-wider text-signal-warn ring-1 ring-signal-warn/30">
                                  retry-branch
                                </span>
                              )}
                            </div>
                            <div className="mt-1 truncate font-mono text-[12.5px] text-ink-100">{s.call}</div>
                            <AnimatePresence>
                              {s.note && s.status === "failure" && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-signal-err/10 px-2 py-1 text-[11px] text-signal-err ring-1 ring-signal-err/30"
                                >
                                  <AlertTriangle className="h-3 w-3" />
                                  {s.note}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          <div className="text-right font-mono text-[11.5px] text-ink-300/70">
                            {s.latencyMs ? `${(s.latencyMs / 1000).toFixed(2)}s` : <span className="text-ink-300/30">—</span>}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                {/* side panel */}
                <div className="col-span-12 md:col-span-4 bg-gradient-to-b from-white/[0.02] to-transparent p-5">
                  <div className="grid grid-cols-2 gap-2">
                    <MetricChip label="success" value={String(stats.ok)} tone="ok" />
                    <MetricChip label="failed"  value={String(stats.fail)} tone="err" />
                  </div>
                  <div className="mt-2 rounded-xl border border-white/10 bg-white/[0.02] p-3">
                    <div className="label-eyebrow">avg latency</div>
                    <div className="mt-0.5 font-display text-[28px] leading-none text-white">
                      {stats.avgLat ? `${(stats.avgLat / 1000).toFixed(2)}s` : "—"}
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-3">
                    <div className="label-eyebrow">last anomaly</div>
                    <AnimatePresence mode="wait">
                      {stats.fail > 0 ? (
                        <motion.div
                          key="anom"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="mt-1 text-[12.5px] leading-relaxed text-ink-100"
                        >
                          <span className="font-mono text-signal-err">E_HALLUCINATED_PARAM</span>
                          <br />
                          assign_user used{" "}
                          <code className="rounded bg-white/[0.06] px-1 font-mono text-[11px]">uid</code>{" "}
                          instead of{" "}
                          <code className="rounded bg-white/[0.06] px-1 font-mono text-[11px]">user_id</code>.
                        </motion.div>
                      ) : (
                        <motion.div
                          key="none"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="mt-1 text-[12.5px] text-ink-300/60"
                        >
                          waiting on data…
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button className="mt-4 inline-flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[12.5px] text-ink-100 transition-colors hover:bg-white/[0.08]">
                    Open full trace
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MetricChip = ({
  label, value, tone,
}: { label: string; value: string; tone: "ok" | "err" }) => {
  const cls = tone === "ok" ? "text-signal-ok" : "text-signal-err";
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
      <div className="label-eyebrow">{label}</div>
      <div className={`mt-0.5 font-display text-[28px] leading-none ${cls}`}>{value}</div>
    </div>
  );
};

export default TraceDemo;
