import { SECTION_IDS } from "../../constants/sectionIds";
import { useInitialHashScroll } from "../../hooks/useScrollToSection";
import JoinMovement from "./sections/JoinMovement";
import LearningGroups from "./sections/LearningGroups";
import Partner from "./sections/Partner";
import Recognition from "./sections/Recognition";
import Scholarships from "./sections/Scholarships";
import TalentTestHero from "./sections/TalentTestHero";
import VisionRoadmap from "./sections/VisionRoadmap";
import FranchiseBusinessModel from "../FranchiseBusinessModel";

function SectionShell({ id, children }) {
  return (
    <section id={id} className="anchored-section section-shell">
      {children}
    </section>
  );
}

export default function HomePage() {
  useInitialHashScroll();
  return (
    <div className="long-home">
      <TalentTestHero />
      <SectionShell id={SECTION_IDS.vision}>
        <VisionRoadmap />
      </SectionShell>
      <SectionShell id={SECTION_IDS.scholarships}>
        <Scholarships />
      </SectionShell>
      <SectionShell id={SECTION_IDS.partner}>
        <Partner />
      </SectionShell>
      <SectionShell id={SECTION_IDS.recognition}>
        <Recognition />
      </SectionShell>
      <SectionShell id={SECTION_IDS.learningGroups}>
        <LearningGroups />
      </SectionShell>
      <FranchiseBusinessModel embedded />
      <JoinMovement />
    </div>
  );
}
