import NavBar from "@/components/sections/nav-bar";
import Hero from "@/components/sections/hero";
import NonDeterminism from "@/components/sections/non-determinism";
import Features from "@/components/sections/features";
import TraceDemo from "@/components/sections/trace-demo";
import MetricsDashboard from "@/components/sections/metrics-dashboard";
import Comparison from "@/components/sections/comparison";
import UseCases from "@/components/sections/use-cases";
import Roadmap from "@/components/sections/roadmap";
import FinalCta from "@/components/sections/final-cta";
import SiteFooter from "@/components/sections/site-footer";

const App = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink-900 text-ink-50">
      <NavBar />
      <main>
        <Hero />
        <NonDeterminism />
        <Features />
        <TraceDemo />
        <MetricsDashboard />
        <Comparison />
        <UseCases />
        <Roadmap />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
};

export default App;
