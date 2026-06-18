import Hero from "@/sections/Hero";
import DeclassifiedSection from "@/sections/DeclassifiedSection";
import LiveIntercepts from "@/sections/LiveIntercepts";
import HowItWorks from "@/sections/HowItWorks";
import Clearance from "@/sections/Clearance";
import AgentTicker from "@/components/AgentTicker";
import FinalCTA from "@/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <DeclassifiedSection />
      <LiveIntercepts />
      <HowItWorks />
      <Clearance />
      <AgentTicker />
      <FinalCTA />
    </>
  );
}
