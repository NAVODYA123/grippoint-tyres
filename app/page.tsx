"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { Services } from "@/components/sections/Services";
import { Catalogue } from "@/components/sections/Catalogue";
import { SizeGuide } from "@/components/sections/SizeGuide";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { SpinHero } from "@/components/hero/SpinHero";
import { tyres } from "@/data/tyres";
import { formatSize, getCompatibleSize } from "@/lib/tyre-utils";

export default function Home() {
  const [width, setWidth] = useState(205);
  const [profile, setProfile] = useState(55);
  const [rim, setRim] = useState(16);
  const [wheelTurns, setWheelTurns] = useState(0);
  const [catalogueFilter, setCatalogueFilter] = useState<string | null>(null);

  const selectedSize = formatSize(width, profile, rim);
  const matchingTyres = useMemo(
    () =>
      catalogueFilter
        ? tyres.filter(
            (tyre) =>
              formatSize(tyre.width, tyre.profile, tyre.rim) === catalogueFilter,
          )
        : tyres,
    [catalogueFilter],
  );

  function chooseOption(
    dimension: "width" | "profile" | "rim",
    value: number,
  ) {
    const compatible = getCompatibleSize(
      tyres,
      { width, profile, rim },
      dimension,
      value,
    );

    setWidth(compatible.width);
    setProfile(compatible.profile);
    setRim(compatible.rim);
    setWheelTurns((turns) => turns + 1);
  }

  function showMatchingTyres() {
    setCatalogueFilter(selectedSize);
    window.requestAnimationFrame(() => {
      document
        .getElementById("catalogue")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  }

  return (
    <main>
      <Header />
      <SpinHero
        tyres={tyres}
        width={width}
        profile={profile}
        rim={rim}
        wheelTurns={wheelTurns}
        selectedSize={selectedSize}
        onChoose={chooseOption}
        onShowMatching={showMatchingTyres}
      />
      <Services />
      <Catalogue
        tyres={matchingTyres}
        catalogueFilter={catalogueFilter}
        onShowAll={() => setCatalogueFilter(null)}
      />
      <SizeGuide />
      <OpeningHours />
      <ContactForm />
      <Footer />
    </main>
  );
}
