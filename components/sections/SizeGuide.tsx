import { sizeSteps } from "@/data/sizeGuide";

export function SizeGuide() {
  return (
    <section id="guide" className="section-pad border-y border-line bg-panel">
      <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">Tyre size guide</p>
          <h2 className="section-title">Read the code</h2>
          <p className="mt-5 max-w-md leading-7 text-zinc-400">
            Tyre markings look technical, but each section tells you something useful. Always confirm fitment against your vehicle handbook or a tyre specialist.
          </p>
        </div>
        <div className="space-y-4">
          {sizeSteps.map(([code, label, text]) => (
            <div key={code} className="card grid grid-cols-[82px_1fr] gap-4 p-5 sm:grid-cols-[110px_1fr] sm:p-6">
              <div className="text-3xl font-black text-grip">{code}</div>
              <div>
                <h3 className="font-black uppercase">{label}</h3>
                <p className="mt-1 text-sm leading-6 text-zinc-400">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
