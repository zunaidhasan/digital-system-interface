import Hero from "@/components/Hero";
import SystemStatus from "@/components/SystemStatus";
import Profile from "@/components/Profile";
import Skills from "@/components/Skills";
import SystemsTrack from "@/components/SystemsTrack";
import Projects from "@/components/Projects";
import Intelligence from "@/components/Intelligence";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import Experience from "@/components/Experience";
import Capabilities from "@/components/Capabilities";
import Contact from "@/components/Contact";

/**
 * Rhythm: static → interaction → major animation → static → visualization.
 * Animation layers enhance this structure — they never gate it.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <SystemStatus />
      <Profile />
      <Skills />
      <SystemsTrack />
      <Projects />
      <Intelligence />
      <ArchitectureDiagram />
      <Experience />
      <Capabilities />
      <Contact />
    </>
  );
}
