import { motion } from "motion/react";
import { TrendingDown, TrendingUp } from "lucide-react";

const sparkPath = (points: number[], w = 220, h = 56) => {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const stepX = w / (points.length - 1);
  return points
    .map((p, i) => {
      const x = i * stepX;
      const y = h - ((p - min) / (max - min || 1)) * h;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
};

const successSeries = [0.62, 0.58, 0.65, 0.7, 0.66, 0.71, 0.74, 0.72, 0.78, 0.81, 0.79, 0.84, 0.86, 0.83, 0.88];
const latencySeries = [1.21, 1.18, 1.25, 1.31, 1.22, 1.14, 1.09, 1.12, 1.06, 1.04, 1.02, 0.99, 1.03, 0.97, 0.94];

const failureCategories = [
  { label: "Hallucinated param",   pct: 38, color: "bg-plasma-300" },
  { label: "Schema mismatch",       pct: 21, color: "bg-plasma-400" },
  { label: "Tool not found",        pct: 14, color: "bg-plasma-500" },
  { label: "Retry exhausted",       pct: 12, color: "bg-signal-warn" },
  { label: "Context window overflow", pct: 9,  color: "bg-signal-err" },
  { label: "Other",                 pct: 6,  color: "bg-ink-300/60" },
];

const MetricsDashboard = () => {
  return (
    <section id="metrics" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-eyebrow">§ 04 — reliability dashboard</span>
            <h2 className="mt-3 max-w-xl font-sans text-[40px] md:text-[56px] leading-[0.98] tracking-tightest text-white">
              Metrics built for{" "}
              <span className="font-display italic text-plasma-200">
                non-deterministic
              </span>{" "}
              systems.
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-ink-200/75">
            Workflow success rate, variance, tool stability, retry behavior,
            failure category, token spend — every number you'd want on the wall
            of an agent infra war-room.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-4">
          {/* big stat 1 */}
          <Card className="col-span-12 md:col-span-5">
            <Eyebrow>workflow.success_rate · last 24h</Eyebrow>
            <div className="mt-3 flex items-end gap-6">
              <div className="font-display text-[80px] md:text-[96px] leading-none tracking-tightest text-white">
                86.4<span className="text-ink-300/50">%</span>
              </div>
              <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-signal-ok/10 px-2.5 py-1 text-[11.5px] text-signal-ok ring-1 ring-signal-ok/30">
                <TrendingUp className="h-3 w-3" />
                +14.2% vs. baseline
              </div>
            </div>
            <Spark series={successSeries} stroke="#B794F4" fill="rgba(183,148,244,0.18)" />
            <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] font-mono text-ink-300/70">
              <KV k="p50" v="0.94s" />
              <KV k="p95" v="1.41s" />
              <KV k="p99" v="2.10s" />
            </div>
          </Card>

          {/* big stat 2 */}
          <Card className="col-span-12 md:col-span-4">
            <Eyebrow>avg.tool_call_latency · last 24h</Eyebrow>
            <div className="mt-3 flex items-end gap-4">
              <div className="font-display text-[64px] leading-none tracking-tightest text-white">
                0.94<span className="text-ink-300/50">s</span>
              </div>
              <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-signal-ok/10 px-2.5 py-1 text-[11.5px] text-signal-ok ring-1 ring-signal-ok/30">
                <TrendingDown className="h-3 w-3" />
                -22.3%
              </div>
            </div>
            <Spark series={latencySeries} stroke="#7DD3FC" fill="rgba(125,211,252,0.16)" />
            <div className="mt-4 font-mono text-[11px] text-ink-300/60">
              22.4k samples · 6 tools · 14 runs
            </div>
          </Card>

          {/* tokens */}
          <Card className="col-span-12 md:col-span-3">
            <Eyebrow>token.spend / run</Eyebrow>
            <div className="mt-3 font-display text-[44px] leading-none text-white">$0.0042</div>
            <div className="mt-1 font-mono text-[11px] text-ink-300/60">in 2,431  ·  out 1,189</div>

            <div className="mt-6 space-y-2.5">
              <Bar label="opus·4.7"   value={42} />
              <Bar label="sonnet·4.6" value={28} />
              <Bar label="haiku·4.5"  value={18} />
              <Bar label="local"      value={12} />
            </div>
          </Card>

          {/* failure categories */}
          <Card className="col-span-12 md:col-span-7">
            <Eyebrow>failure.categories · last 1,000 runs</Eyebrow>
            <div className="mt-5 space-y-3.5">
              {failureCategories.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="grid grid-cols-[180px_1fr_50px] items-center gap-3"
                >
                  <span className="font-mono text-[12px] text-ink-200/80">{f.label}</span>
                  <div className="relative h-2 rounded-full bg-white/[0.05] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${f.pct}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 1, delay: 0.1 + i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
                      className={`absolute inset-y-0 left-0 rounded-full ${f.color}`}
                    />
                  </div>
                  <span className="text-right font-mono text-[12px] text-ink-200/80">{f.pct}%</span>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* trace heatmap */}
          <Card className="col-span-12 md:col-span-5">
            <Eyebrow>tool.stability — 7-day heatmap</Eyebrow>
            <div className="mt-5 grid grid-cols-[110px_1fr] gap-3">
              {["create_ticket", "assign_user", "send_email", "notify_slack", "log_event"].map((t, i) => (
                <ToolRow key={t} name={t} seed={i} />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-[10.5px] font-mono text-ink-300/60">
              <span>← 7d ago</span>
              <div className="flex items-center gap-1">
                <span>stable</span>
                <span className="ml-1 h-2 w-3 rounded-sm bg-signal-ok/80" />
                <span className="h-2 w-3 rounded-sm bg-signal-warn/80" />
                <span className="h-2 w-3 rounded-sm bg-signal-err/80" />
                <span>fragile</span>
              </div>
              <span>now →</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

const Card = ({ className = "", children }: { className?: string; children: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
    className={`relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/60 p-6 backdrop-blur ${className}`}
  >
    {children}
  </motion.div>
);

const Eyebrow = ({ children }: { children: any }) => (
  <div className="label-eyebrow">{children}</div>
);

const KV = ({ k, v }: { k: string; v: string }) => (
  <div className="flex items-baseline justify-between rounded-md border border-white/5 bg-white/[0.02] px-2 py-1.5">
    <span className="text-ink-300/60">{k}</span>
    <span className="text-ink-100">{v}</span>
  </div>
);

const Bar = ({ label, value }: { label: string; value: number }) => (
  <div>
    <div className="flex items-center justify-between font-mono text-[10.5px]">
      <span className="text-ink-200/70">{label}</span>
      <span className="text-ink-300/60">{value}%</span>
    </div>
    <div className="mt-1 h-1.5 rounded-full bg-white/[0.05]">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        className="h-full rounded-full bg-gradient-to-r from-plasma-300 to-plasma-500"
      />
    </div>
  </div>
);

const Spark = ({
  series, stroke, fill,
}: { series: number[]; stroke: string; fill: string }) => {
  const d = sparkPath(series);
  const area = `${d} L 220 56 L 0 56 Z`;
  return (
    <svg viewBox="0 0 220 56" className="mt-4 h-14 w-full" preserveAspectRatio="none">
      <path d={area} fill={fill} />
      <path d={d} stroke={stroke} strokeWidth="1.5" fill="none" />
      <circle cx="220" cy={56 - ((series[series.length - 1] - Math.min(...series)) / (Math.max(...series) - Math.min(...series))) * 56} r="3" fill={stroke} />
    </svg>
  );
};

const ToolRow = ({ name, seed }: { name: string; seed: number }) => {
  // pseudo-deterministic 28 cells
  const cells = Array.from({ length: 28 }, (_, i) => {
    const r = Math.abs(Math.sin((seed + 1) * (i + 1) * 13.37));
    if (r > 0.85) return "err";
    if (r > 0.55) return "warn";
    return "ok";
  });
  const cellColor: Record<string, string> = {
    ok:   "bg-signal-ok/55",
    warn: "bg-signal-warn/75",
    err:  "bg-signal-err/80",
  };
  return (
    <>
      <span className="self-center truncate font-mono text-[11px] text-ink-200/80">{name}</span>
      <div className="grid grid-cols-[repeat(28,minmax(0,1fr))] gap-[3px]">
        {cells.map((c, i) => (
          <span key={i} className={`h-3.5 rounded-[2px] ${cellColor[c]}`} />
        ))}
      </div>
    </>
  );
};

export default MetricsDashboard;
