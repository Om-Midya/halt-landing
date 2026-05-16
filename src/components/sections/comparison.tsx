import { motion } from "motion/react";
import { Check, Minus } from "lucide-react";

type Cell = "yes" | "partial" | "no" | string;

type Row = {
  capability: string;
  halt: Cell;
  langsmith: Cell;
  langfuse: Cell;
  arize: Cell;
  helicone: Cell;
  braintrust: Cell;
};

const rows: Row[] = [
  { capability: "Prompt / LLM tracing",          halt: "yes", langsmith: "yes", langfuse: "yes", arize: "yes", helicone: "yes", braintrust: "yes" },
  { capability: "Workflow reliability scoring",  halt: "yes", langsmith: "no",  langfuse: "no",  arize: "partial", helicone: "no",  braintrust: "partial" },
  { capability: "Hallucinated parameter detection", halt: "yes", langsmith: "no", langfuse: "no", arize: "no", helicone: "no", braintrust: "no" },
  { capability: "Multi-run variance analysis",   halt: "yes", langsmith: "no",  langfuse: "partial", arize: "yes", helicone: "no", braintrust: "yes" },
  { capability: "Workflow replay (deterministic)", halt: "yes", langsmith: "no", langfuse: "no", arize: "no", helicone: "no", braintrust: "no" },
  { capability: "MCP-native introspection",      halt: "yes", langsmith: "no",  langfuse: "no",  arize: "no",  helicone: "no",  braintrust: "no" },
  { capability: "Tool description recommendations", halt: "yes", langsmith: "no", langfuse: "no", arize: "no", helicone: "no", braintrust: "no" },
  { capability: "Cost / token observability",    halt: "yes", langsmith: "yes", langfuse: "yes", arize: "yes", helicone: "yes", braintrust: "yes" },
];

const Comparison = () => {
  return (
    <section id="comparison" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-5">
            <span className="label-eyebrow">§ 05 — positioning</span>
            <h2 className="mt-3 font-sans text-[40px] md:text-[56px] leading-[0.98] tracking-tightest text-white">
              They trace prompts.
              <br />
              <span className="font-display italic text-plasma-200">We stress</span>{" "}
              workflows.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-200/75">
              Most LLM observability tools were built for a world where one
              prompt produces one completion. Agent workflows aren't that —
              they are graphs of tool calls with non-deterministic branching
              and recoverable failure. Halt is the missing layer.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[11px] text-ink-200/80">
              <span className="h-1.5 w-1.5 rounded-full bg-plasma-300 animate-pulse-dot" />
              "Playwright × Datadog, for AI agents."
            </div>
          </div>

          <div className="col-span-12 md:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800/60 backdrop-blur">
              <div className="grid grid-cols-[1.4fr_repeat(6,minmax(0,1fr))] border-b border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-300/70">
                <div>capability</div>
                <div className="text-center text-plasma-200">halt</div>
                <div className="text-center">langsmith</div>
                <div className="text-center">langfuse</div>
                <div className="text-center">arize</div>
                <div className="text-center">helicone</div>
                <div className="text-center">braintrust</div>
              </div>
              <ul>
                {rows.map((r, i) => (
                  <motion.li
                    key={r.capability}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: i * 0.03 }}
                    className="grid grid-cols-[1.4fr_repeat(6,minmax(0,1fr))] items-center border-t border-white/5 px-4 py-3 text-[12.5px] hover:bg-white/[0.02]"
                  >
                    <div className="pr-4 text-ink-100/90">{r.capability}</div>
                    <CellGlyph v={r.halt} highlight />
                    <CellGlyph v={r.langsmith} />
                    <CellGlyph v={r.langfuse} />
                    <CellGlyph v={r.arize} />
                    <CellGlyph v={r.helicone} />
                    <CellGlyph v={r.braintrust} />
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CellGlyph = ({ v, highlight = false }: { v: Cell; highlight?: boolean }) => {
  const base = "grid h-7 w-7 place-items-center rounded-full ring-1";
  if (v === "yes") {
    return (
      <div className="flex justify-center">
        <span className={`${base} ${highlight ? "bg-plasma-500/20 ring-plasma-300/40 text-plasma-200" : "bg-signal-ok/10 ring-signal-ok/30 text-signal-ok"}`}>
          <Check className="h-3.5 w-3.5" />
        </span>
      </div>
    );
  }
  if (v === "partial") {
    return (
      <div className="flex justify-center">
        <span className={`${base} bg-signal-warn/10 ring-signal-warn/30 text-signal-warn`}>
          <Minus className="h-3.5 w-3.5" />
        </span>
      </div>
    );
  }
  if (v === "no") {
    return (
      <div className="flex justify-center">
        <span className="grid h-7 w-7 place-items-center rounded-full text-ink-300/30">
          <span className="h-px w-3 bg-current" />
        </span>
      </div>
    );
  }
  return <div className="text-center font-mono text-[11px] text-ink-200">{v}</div>;
};

export default Comparison;
