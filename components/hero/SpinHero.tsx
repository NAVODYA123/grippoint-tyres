import type { Tyre } from "@/types/tyre";
import { site } from "@/data/site";
import { TyreGraphic } from "./TyreGraphic";
import { SizeSelector } from "./SizeSelector";

type SpinHeroProps = {
  tyres: Tyre[];
  width: number;
  profile: number;
  rim: number;
  wheelTurns: number;
  selectedSize: string;
  onChoose: (
    dimension: "width" | "profile" | "rim",
    value: number,
  ) => void;
  onShowMatching: () => void;
};

export function SpinHero({
  tyres,
  width,
  profile,
  rim,
  wheelTurns,
  selectedSize,
  onChoose,
  onShowMatching,
}: SpinHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-grip/10 blur-3xl" />
      <div className="container-shell relative grid min-h-[720px] items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <TyreGraphic
          selectedSize={selectedSize}
          rim={rim}
          wheelTurns={wheelTurns}
        />

        <div>
          <p className="eyebrow">Interactive tyre finder</p>
          <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-5xl lg:text-6xl">
            Spin to find <span className="text-grip">your size.</span>
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-zinc-400">
            Choose a tyre size to spin the wheel and reveal the catalogue entries that match.
          </p>

          <SizeSelector
            tyres={tyres}
            width={width}
            profile={profile}
            rim={rim}
            onChoose={onChoose}
          />

          <p aria-live="polite" aria-atomic="true" className="mt-6 text-lg font-black text-white">
            Selected size: <span className="text-grip">{selectedSize}</span>
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onShowMatching}
              className="rounded-full bg-grip px-7 py-4 text-center font-black text-ink transition hover:bg-yellow-300"
            >
              See matching tyres
            </button>
            <a
              href={`tel:${site.phone}`}
              className="rounded-full border border-zinc-700 px-7 py-4 text-center font-bold transition hover:border-grip hover:text-grip"
            >
              Call now
            </a>
          </div>
          <p className="mt-4 text-sm text-zinc-500">Concept project · Placeholder contact details</p>
        </div>
      </div>
    </section>
  );
}
