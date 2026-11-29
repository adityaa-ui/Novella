"use client";

import { useState } from "react";
import { Header } from "./Header";
import { HeroManifesto } from "./HeroManifesto";
import { PrinciplesSection } from "./PrinciplesSection";
import { PatronsSection } from "./PatronsSection";
import { ChroniclesSection } from "./ChroniclesSection";
import { CustodiansSection } from "./CustodiansSection";
import { Footer } from "./Footer";
import { CommissionConciergeModal } from "./CommissionConciergeModal";

export function NovellaExperience() {
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  const openConcierge = () => setIsConciergeOpen(true);
  const closeConcierge = () => setIsConciergeOpen(false);

  return (
    <div className="paper-grain min-h-screen bg-linen text-espresso">
      <Header onOpenConcierge={openConcierge} />

      <main>
        <HeroManifesto onOpenConcierge={openConcierge} />
        <PrinciplesSection />
        <PatronsSection />
        <ChroniclesSection onOpenConcierge={openConcierge} />
        <CustodiansSection />
      </main>

      <Footer />

      <CommissionConciergeModal
        isOpen={isConciergeOpen}
        onClose={closeConcierge}
      />
    </div>
  );
}
