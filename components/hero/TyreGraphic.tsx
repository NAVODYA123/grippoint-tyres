import { TyreDrawing } from "@/components/TyreDrawing";

type TyreGraphicProps = {
  selectedSize: string;
  rim: number;
  wheelTurns: number;
};

export function TyreGraphic({
  selectedSize,
  rim,
  wheelTurns,
}: TyreGraphicProps) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute left-4 top-4 z-10 rounded-full border border-line bg-ink/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-zinc-400 backdrop-blur">
        Live size finder
      </div>
      <TyreDrawing
        size={selectedSize}
        rim={rim}
        wheelTurns={wheelTurns}
        className="h-auto w-full"
        enableTilt
      />
    </div>
  );
}
