import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="section-pad border-t border-line bg-panel">
      <div className="container-shell">
        <p className="eyebrow">What we do</p>
        <h2 className="section-title">Built for the road ahead</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article key={service.number} className="card p-6 transition hover:border-grip/60">
              <span className="text-sm font-black text-grip">{service.number}</span>
              <h3 className="mt-10 text-xl font-black uppercase">{service.title}</h3>
              <p className="mt-3 leading-7 text-zinc-400">{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
