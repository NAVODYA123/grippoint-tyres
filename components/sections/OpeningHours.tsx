import { openingHours } from "@/data/hours";

export function OpeningHours() {
  return (
    <section id="hours" className="section-pad">
      <div className="container-shell grid gap-8 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Opening hours</p>
          <h2 className="section-title">When to drop by</h2>
          <p className="mt-5 text-zinc-400">Placeholder hours for the fictional shop.</p>
        </div>
        <div className="card divide-y divide-line p-6">
          {openingHours.map(([day, hours]) => (
            <div key={day} className="flex justify-between gap-5 py-4 font-bold">
              <span className="text-zinc-400">{day}</span>
              <span>{hours}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
