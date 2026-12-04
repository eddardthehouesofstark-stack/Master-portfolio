import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AgentProfile } from "@/components/sections/AgentProfile";
import { MissionFiles } from "@/components/sections/MissionFiles";
import { GadgetLoadout } from "@/components/sections/GadgetLoadout";
import { OperationHistory } from "@/components/sections/OperationHistory";
import { AssignmentBriefing } from "@/components/sections/AssignmentBriefing";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { OpeningSequence } from "@/components/effects/OpeningSequence";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { AudioControl } from "@/components/effects/AudioControl";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { CinematicScroll } from "@/components/effects/CinematicScroll";

export default function Home() {
  return (
    <OpeningSequence>
      <main id="top" className="site-shell min-h-dvh">
        <CinematicScroll />
        <a className="skip-link" href="#profile">Skip to content</a>
        <ScrollProgress />
        <CustomCursor />
        <AudioControl />
        <SmoothScroll />
        <Navbar />
        <Hero />
        <AgentProfile />
        <MissionFiles />
        <GadgetLoadout />
        <OperationHistory />
        <AssignmentBriefing />
        <Footer />
      </main>
    </OpeningSequence>
  );
}
