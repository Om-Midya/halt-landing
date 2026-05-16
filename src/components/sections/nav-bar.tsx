import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import BrandMark from "@/components/ui/brand-mark";
import { cn } from "@/lib/utils";

const links = [
  { label: "Product",      href: "#features" },
  { label: "Trace demo",   href: "#trace" },
  { label: "Reliability",  href: "#metrics" },
  { label: "vs others",    href: "#comparison" },
  { label: "Roadmap",      href: "#roadmap" },
];

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "pt-3" : "pt-5"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1240px] items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500",
          scrolled
            ? "bg-ink-900/70 backdrop-blur-xl hairline mx-4 md:mx-auto"
            : "bg-transparent"
        )}
      >
        <a href="#top" className="flex items-center gap-3">
          <BrandMark />
          <span className="hidden md:inline-block h-4 w-px bg-white/15" />
          <span className="hidden md:inline-block text-[11px] font-mono tracking-wider text-ink-300/70">
            agent-workflow stress-tester
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1 text-[13px] text-ink-100/80">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] text-ink-100/80 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px] tracking-wide">2.1k</span>
          </a>
          <a
            href="#cta"
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-white pl-4 pr-2 text-[13px] font-medium text-ink-900 transition-all hover:bg-plasma-200"
          >
            Start stress test
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-900 text-white transition-transform group-hover:translate-x-[1px] group-hover:-translate-y-[1px]">
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </a>
        </div>
      </div>
    </motion.header>
  );
};

export default NavBar;
