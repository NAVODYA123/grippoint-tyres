import type { Tyre } from "@/types/tyre";

export const formatSize = (width: number, profile: number, rim: number) =>
  `${width}/${profile} R${rim}`;

export function getCompatibleSize(
  tyres: Tyre[],
  current: { width: number; profile: number; rim: number },
  dimension: "width" | "profile" | "rim",
  value: number,
) {
  let nextWidth = current.width;
  let nextProfile = current.profile;
  let nextRim = current.rim;

  if (dimension === "width") nextWidth = value;
  if (dimension === "profile") nextProfile = value;
  if (dimension === "rim") nextRim = value;

  const exactMatch = tyres.some(
    (tyre) =>
      tyre.width === nextWidth &&
      tyre.profile === nextProfile &&
      tyre.rim === nextRim,
  );

  if (!exactMatch) {
    let compatible: Tyre | undefined;

    if (dimension === "width") {
      compatible =
        tyres.find(
          (tyre) =>
            tyre.width === nextWidth &&
            tyre.profile === current.profile &&
            tyre.rim === current.rim,
        ) ??
        tyres.find(
          (tyre) =>
            tyre.width === nextWidth && tyre.profile === current.profile,
        ) ??
        tyres.find((tyre) => tyre.width === nextWidth);
    } else if (dimension === "profile") {
      compatible =
        tyres.find(
          (tyre) =>
            tyre.width === current.width &&
            tyre.profile === nextProfile &&
            tyre.rim === current.rim,
        ) ??
        tyres.find(
          (tyre) =>
            tyre.width === current.width && tyre.profile === nextProfile,
        ) ??
        tyres.find((tyre) => tyre.profile === nextProfile);
    } else {
      compatible =
        tyres.find(
          (tyre) =>
            tyre.width === current.width &&
            tyre.profile === current.profile &&
            tyre.rim === nextRim,
        ) ??
        tyres.find(
          (tyre) => tyre.width === current.width && tyre.rim === nextRim,
        ) ??
        tyres.find((tyre) => tyre.rim === nextRim);
    }

    if (compatible) {
      nextWidth = compatible.width;
      nextProfile = compatible.profile;
      nextRim = compatible.rim;
    }
  }

  return { width: nextWidth, profile: nextProfile, rim: nextRim };
}
