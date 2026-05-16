import { motion } from "motion/react";
import { ArrowUpRight, Terminal } from "lucide-react";
import ShaderBackground from "@/components/ui/shader-background";

const FinalCta = () => {
  return (
    <section id="cta" className="relative isolate overflow-hidden py-28 md:py-40">
      {/* shader as edge-to-edge backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <ShaderBackground className="absolute inset-0 h-full w-full opacity-[0.7]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/30 via-ink-900/10 to-ink-900" />
        <div className="absolute inset-0 [mask-image:radial-gradient(80%_60%_at_50%_50%,#000_30%,transparent_75%)]" />
      </div>
      <div className="grain pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto max-w-[1240px] px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="label-eyebrow"
        >
          § 08 — get started
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mt-4 max-w-[900px] font-sans text-[44px] sm:text-[64px] md:text-[80px] leading-[0.95] tracking-tightest text-white"
        >
          Halt fragile workflows.
          <br />
          <span className="font-display italic text-plasma-200">
            Before
          </span>{" "}
          they reach production.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-[560px] text-[15px] leading-relaxed text-ink-200/80"
        >
          One-line install. Point Halt at your tool catalog and your first
          workflow. Get a reliability report in under five minutes.
        </motion.p>

        {/* install line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-10 inline-flex items-center gap-3 rounded-full border border-white/15 bg-ink-900/70 px-5 py-3 backdrop-blur-xl"
        >
          <Terminal className="h-3.5 w-3.5 text-plasma-200" />
          <code className="font-mono text-[13px] text-ink-100">
            npx halt init --target ./agent
          </code>
          <button className="rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10.5px] text-ink-200 transition hover:bg-white/[0.12]">
            copy
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-white pl-6 pr-2 text-[14px] font-medium text-ink-900 transition-all hover:bg-plasma-200"
          >
            Start free — open dashboard
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-900 text-white transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
          <a
            href="#"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-[14px] text-ink-100 backdrop-blur transition-colors hover:bg-white/[0.08]"
          >
            Talk to engineering
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 font-mono text-[11px] tracking-wider text-ink-300/60"
        >
          no credit card · open-source core · self-host or cloud
        </motion.p>
      </div>
    </section>
  );
};

export default FinalCta;
