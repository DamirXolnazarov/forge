import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import StatusStrip from "@/components/sections/StatusStrip";
import Problem from "@/components/sections/Problem";
import PromiseSection from "@/components/sections/Promise";
import AgentShowcase from "@/components/sections/AgentShowcase";
import Comparison from "@/components/sections/Comparison";
import SleepMode from "@/components/sections/SleepMode";
import Pricing from "@/components/sections/Pricing";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Roadmap from "@/components/sections/Roadmap";
import WaitlistFormSection from "@/components/sections/WaitlistFormSection";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StatusStrip />
        <Problem />
        <PromiseSection />
        <AgentShowcase />
        <Comparison />
        <SleepMode />
        <Pricing />
        <FeatureGrid />
        <Roadmap />
        <WaitlistFormSection />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
