import type { Tyre } from "@/types/tyre";
import { formatSize } from "@/lib/tyre-utils";
import { TyreDrawing } from "@/components/TyreDrawing";

type CatalogueProps = {
  tyres: Tyre[];
  catalogueFilter: string | null;
  onShowAll: () => void;
};

export function Catalogue({
  tyres,
  catalogueFilter,
  onShowAll,
}: CatalogueProps) {
  return (
    <section id="catalogue" className="section-pad">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Featured catalogue</p>
            <h2 className="section-title">Find your fit</h2>
          </div>
          <div className="max-w-md">
            <p className="text-zinc-400">
              {catalogueFilter
                ? `Showing tyres that match ${catalogueFilter}.`
                : "Illustrative products for this concept — availability and specifications are placeholders."}
            </p>
            {catalogueFilter && (
              <button
                type="button"
                onClick={onShowAll}
                className="mt-3 rounded-full border border-zinc-700 px-5 py-2 font-bold text-white transition hover:border-grip hover:text-grip"
              >
                Show all tyres
              </button>
            )}
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {tyres.map((tyre) => (
            <article key={tyre.name} className="card overflow-hidden">
              <div className="grid h-44 place-items-center bg-zinc-950">
                <TyreDrawing
                  size={formatSize(tyre.width, tyre.profile, tyre.rim)}
                  rim={tyre.rim}
                  tread={
                    tyre.type === "Performance"
                      ? "performance"
                      : tyre.type === "SUV / 4x4"
                        ? "suv"
                        : tyre.type === "Touring"
                          ? "touring"
                          : "all-season"
                  }
                  compact
                  className="h-40 w-40"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-grip">{tyre.type}</span>
                  <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">{tyre.tag}</span>
                </div>
                <h3 className="mt-4 text-xl font-black uppercase">{tyre.name}</h3>
                <p className="mt-2 text-zinc-400">
                  {formatSize(tyre.width, tyre.profile, tyre.rim)}
                </p>
                <a href="#contact" className="mt-6 inline-block font-bold text-white hover:text-grip">Ask about availability →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
