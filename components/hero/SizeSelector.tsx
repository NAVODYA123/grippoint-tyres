import type { Tyre } from "@/types/tyre";

type SizeSelectorProps = {
  tyres: Tyre[];
  width: number;
  profile: number;
  rim: number;
  onChoose: (
    dimension: "width" | "profile" | "rim",
    value: number,
  ) => void;
};

export function SizeSelector({
  tyres,
  width,
  profile,
  rim,
  onChoose,
}: SizeSelectorProps) {
  const uniqueWidths = [...new Set(tyres.map((tyre) => tyre.width))].sort(
    (a, b) => a - b,
  );
  const uniqueProfiles = [...new Set(tyres.map((tyre) => tyre.profile))].sort(
    (a, b) => a - b,
  );
  const uniqueRims = [...new Set(tyres.map((tyre) => tyre.rim))].sort(
    (a, b) => a - b,
  );

  return (
    <div className="mt-8 space-y-5">
      {[
        { label: "Width", values: uniqueWidths, selected: width, dimension: "width" as const },
        { label: "Profile", values: uniqueProfiles, selected: profile, dimension: "profile" as const },
        { label: "Rim", values: uniqueRims, selected: rim, dimension: "rim" as const },
      ].map((group) => (
        <fieldset key={group.label}>
          <legend className="mb-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
            {group.label}
          </legend>
          <div className="flex flex-wrap gap-2">
            {group.values.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={group.selected === value}
                onClick={() => onChoose(group.dimension, value)}
                className={`min-h-12 min-w-16 rounded-full border px-5 font-black transition focus:outline-none focus:ring-2 focus:ring-grip focus:ring-offset-2 focus:ring-offset-ink ${
                  group.selected === value
                    ? "border-grip bg-grip text-ink"
                    : "border-zinc-700 bg-panel text-white hover:border-grip hover:text-grip"
                }`}
              >
                {group.dimension === "rim" ? `R${value}` : value}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
