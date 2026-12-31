"use client";

import { FormEvent, useMemo, useState } from "react";

const services = [
  {
    number: "01",
    title: "Tyre fitting",
    text: "Professional mounting, balancing and fitment for everyday vehicles.",
  },
  {
    number: "02",
    title: "Wheel alignment",
    text: "Precision alignment checks to help tyres wear evenly and last longer.",
  },
  {
    number: "03",
    title: "Puncture repair",
    text: "Fast inspections and repairs when a safe, repairable puncture is found.",
  },
  {
    number: "04",
    title: "Seasonal advice",
    text: "Straightforward guidance on choosing the right tyre for local conditions.",
  },
];

type Tyre = {
  name: string;
  type: string;
  width: number;
  profile: number;
  rim: number;
  tag: string;
};

const tyres: Tyre[] = [
  {
    name: "RoadGrip City",
    type: "All-season",
    width: 205,
    profile: 55,
    rim: 16,
    tag: "Daily comfort",
  },
  {
    name: "GripPoint Sport",
    type: "Performance",
    width: 225,
    profile: 45,
    rim: 17,
    tag: "Sharp handling",
  },
  {
    name: "TerrainMax",
    type: "SUV / 4x4",
    width: 265,
    profile: 65,
    rim: 17,
    tag: "All-road grip",
  },
  {
    name: "RoadGrip Touring",
    type: "Touring",
    width: 205,
    profile: 60,
    rim: 16,
    tag: "Quiet comfort",
  },
  {
    name: "GripPoint Allroad",
    type: "All-season",
    width: 215,
    profile: 55,
    rim: 17,
    tag: "Versatile grip",
  },
  {
    name: "UrbanGrip",
    type: "City",
    width: 215,
    profile: 60,
    rim: 16,
    tag: "City driving",
  },
  {
    name: "SportMax",
    type: "Performance",
    width: 225,
    profile: 50,
    rim: 17,
    tag: "Responsive",
  },
  {
    name: "RoadGrip XL",
    type: "All-season",
    width: 235,
    profile: 55,
    rim: 18,
    tag: "Long distance",
  },
];

const uniqueWidths = [...new Set(tyres.map((tyre) => tyre.width))].sort(
  (a, b) => a - b,
);
const uniqueProfiles = [...new Set(tyres.map((tyre) => tyre.profile))].sort(
  (a, b) => a - b,
);
const uniqueRims = [...new Set(tyres.map((tyre) => tyre.rim))].sort(
  (a, b) => a - b,
);

const formatSize = (width: number, profile: number, rim: number) =>
  `${width}/${profile} R${rim}`;

const sizeSteps = [
  ["205", "Tyre width", "The width of the tyre in millimetres."],
  ["55", "Aspect ratio", "Sidewall height as a percentage of tyre width."],
  ["R16", "Construction", "R means radial construction; 16 is rim diameter in inches."],
];

export default function Home() {
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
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
    let nextWidth = width;
    let nextProfile = profile;
    let nextRim = rim;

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
              tyre.profile === profile &&
              tyre.rim === rim,
          ) ??
          tyres.find(
            (tyre) => tyre.width === nextWidth && tyre.profile === profile,
          ) ??
          tyres.find((tyre) => tyre.width === nextWidth);
      } else if (dimension === "profile") {
        compatible =
          tyres.find(
            (tyre) =>
              tyre.width === width &&
              tyre.profile === nextProfile &&
              tyre.rim === rim,
          ) ??
          tyres.find(
            (tyre) => tyre.width === width && tyre.profile === nextProfile,
          ) ??
          tyres.find((tyre) => tyre.profile === nextProfile);
      } else {
        compatible =
          tyres.find(
            (tyre) =>
              tyre.width === width &&
              tyre.profile === profile &&
              tyre.rim === nextRim,
          ) ??
          tyres.find(
            (tyre) => tyre.width === width && tyre.rim === nextRim,
          ) ??
          tyres.find((tyre) => tyre.rim === nextRim);
      }

      if (compatible) {
        nextWidth = compatible.width;
        nextProfile = compatible.profile;
        nextRim = compatible.rim;
      }
    }

    setWidth(nextWidth);
    setProfile(nextProfile);
    setRim(nextRim);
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("submitting");

    const form = event.currentTarget;

    try {
      const response = await fetch("https://formspree.io/f/mzegwvoo", {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Formspree submission failed");
      }

      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <main>
      <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
        <div className="container-shell flex h-16 items-center justify-between sm:h-20">
          <a href="#" className="flex items-center gap-2 text-lg font-black uppercase tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-grip text-ink">GP</span>
            GripPoint
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold text-zinc-400 md:flex">
            <a className="transition hover:text-grip" href="#services">Services</a>
            <a className="transition hover:text-grip" href="#catalogue">Catalogue</a>
            <a className="transition hover:text-grip" href="#guide">Size guide</a>
            <a className="transition hover:text-grip" href="#contact">Contact</a>
          </nav>
          <a href="tel:+440000000000" className="rounded-full bg-grip px-4 py-2 text-sm font-black text-ink transition hover:bg-yellow-300">
            Call now
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-grip/10 blur-3xl" />
        <div className="container-shell relative grid min-h-[720px] items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute left-4 top-4 z-10 rounded-full border border-line bg-ink/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-zinc-400 backdrop-blur">
              Live size finder
            </div>
            <svg
              viewBox="0 0 600 600"
              role="img"
              aria-label={`Illustration of a tyre with size ${selectedSize}`}
              className="h-auto w-full"
            >
              <defs>
                <path
                  id="sidewall-text-path"
                  d="M 300,300 m -210,0 a 210,210 0 1,1 420,0 a 210,210 0 1,1 -420,0"
                />
                <radialGradient id="sidewall" cx="35%" cy="25%">
                  <stop offset="0%" stopColor="#34383f" />
                  <stop offset="55%" stopColor="#17191e" />
                  <stop offset="100%" stopColor="#08090b" />
                </radialGradient>
              </defs>
              <circle cx="300" cy="300" r="258" fill="#090a0c" stroke="#292c32" strokeWidth="8" />
              <g
                className="wheel-spin"
                style={{ transform: `rotate(${wheelTurns * 36}deg)` }}
              >
                <circle cx="300" cy="300" r="238" fill="url(#sidewall)" stroke="#090a0c" strokeWidth="16" />
                {Array.from({ length: 28 }).map((_, index) => (
                  <line
                    key={index}
                    x1="300"
                    y1="64"
                    x2="300"
                    y2="88"
                    stroke="#0a0b0d"
                    strokeWidth="12"
                    strokeLinecap="round"
                    transform={`rotate(${index * (360 / 28)} 300 300)`}
                  />
                ))}
              </g>
              <g
                className="wheel-rim"
                style={{ transform: `scale(${0.78 + (rim - 16) * 0.11})` }}
              >
                <circle cx="300" cy="300" r="128" fill="#090a0c" stroke="#5a606b" strokeWidth="14" />
                <circle cx="300" cy="300" r="102" fill="#15171b" stroke="#facc15" strokeWidth="8" />
                {Array.from({ length: 8 }).map((_, index) => (
                  <g key={index} transform={`rotate(${index * 45} 300 300)`}>
                    <rect x="290" y="198" width="20" height="102" rx="10" fill="#6b717c" />
                  </g>
                ))}
                <circle cx="300" cy="300" r="42" fill="#090a0c" stroke="#facc15" strokeWidth="10" />
                <circle cx="300" cy="300" r="12" fill="#facc15" />
              </g>
              <text fill="#facc15" fontSize="18" fontWeight="900" letterSpacing="3">
                <textPath href="#sidewall-text-path" startOffset="4%">
                  {selectedSize} · GRIPPOINT · ROAD READY ·
                </textPath>
              </text>
              <text x="300" y="310" fill="#ffffff" fontSize="34" fontWeight="900" textAnchor="middle">
                {selectedSize}
              </text>
              <text x="300" y="338" fill="#a1a1aa" fontSize="12" fontWeight="700" letterSpacing="3" textAnchor="middle">
                SELECTED SIZE
              </text>
            </svg>
          </div>

          <div>
            <p className="eyebrow">Interactive tyre finder</p>
            <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-5xl lg:text-6xl">
              Spin to find <span className="text-grip">your size.</span>
            </h1>
            <p className="mt-5 max-w-xl leading-7 text-zinc-400">
              Choose a tyre size to spin the wheel and reveal the catalogue entries that match.
            </p>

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
                        onClick={() => chooseOption(group.dimension, value)}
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

            <p aria-live="polite" aria-atomic="true" className="mt-6 text-lg font-black text-white">
              Selected size: <span className="text-grip">{selectedSize}</span>
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={showMatchingTyres}
                className="rounded-full bg-grip px-7 py-4 text-center font-black text-ink transition hover:bg-yellow-300"
              >
                See matching tyres
              </button>
              <a
                href="tel:+440000000000"
                className="rounded-full border border-zinc-700 px-7 py-4 text-center font-bold transition hover:border-grip hover:text-grip"
              >
                Call now
              </a>
            </div>
            <p className="mt-4 text-sm text-zinc-500">Concept project · Placeholder contact details</p>
          </div>
        </div>
      </section>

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
                  onClick={() => setCatalogueFilter(null)}
                  className="mt-3 rounded-full border border-zinc-700 px-5 py-2 font-bold text-white transition hover:border-grip hover:text-grip"
                >
                  Show all tyres
                </button>
              )}
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {matchingTyres.map((tyre) => (
              <article key={tyre.name} className="card overflow-hidden">
                <div className="grid h-44 place-items-center bg-zinc-950">
                  <div className="grid h-28 w-28 place-items-center rounded-full border-[14px] border-zinc-700 bg-ink shadow-inner">
                    <span className="h-10 w-10 rounded-full border-4 border-grip" />
                  </div>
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

      <section id="hours" className="section-pad">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Opening hours</p>
            <h2 className="section-title">When to drop by</h2>
            <p className="mt-5 text-zinc-400">Placeholder hours for the fictional shop.</p>
          </div>
          <div className="card divide-y divide-line p-6">
            {[
              ["Monday – Friday", "8:00 – 18:00"],
              ["Saturday", "9:00 – 16:00"],
              ["Sunday", "Closed"],
            ].map(([day, hours]) => (
              <div key={day} className="flex justify-between gap-5 py-4 font-bold">
                <span className="text-zinc-400">{day}</span>
                <span>{hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-pad border-t border-line bg-grip text-ink">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em]">Get in touch</p>
            <h2 className="text-4xl font-black uppercase leading-tight sm:text-5xl">Let’s get you rolling</h2>
            <p className="mt-5 max-w-md leading-7 text-ink/70">
              Placeholder contact: +44 0000 000000 · hello@grippoint.example
            </p>
            <p className="mt-3 text-sm font-bold">Concept project — replace all placeholder details before launch.</p>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl bg-ink p-6 text-white sm:p-8">
            <label className="grid gap-2 text-sm font-bold">
              Name
              <input required name="name" className="rounded-lg border border-line bg-panel px-4 py-3 outline-none focus:border-grip" placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Email
              <input required type="email" name="email" className="rounded-lg border border-line bg-panel px-4 py-3 outline-none focus:border-grip" placeholder="you@example.com" />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Message
              <textarea required name="message" rows={4} className="resize-y rounded-lg border border-line bg-panel px-4 py-3 outline-none focus:border-grip" placeholder="Tell us your tyre size or what you need" />
            </label>
            <button
              type="submit"
              disabled={formStatus === "submitting"}
              className="rounded-full bg-grip px-6 py-3 font-black text-ink transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {formStatus === "submitting" ? "Sending…" : "Send enquiry"}
            </button>
            {formStatus === "success" && (
              <p role="status" className="rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm font-bold text-emerald-300">
                Thanks — your enquiry has been sent successfully.
              </p>
            )}
            {formStatus === "error" && (
              <p role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm font-bold text-red-300">
                We couldn’t send your enquiry. Please try again or call us directly.
              </p>
            )}
            <p className="text-xs text-zinc-500">Form submissions are sent to Formspree.</p>
          </form>
        </div>
      </section>

      <footer className="border-t border-line bg-ink py-8">
        <div className="container-shell flex flex-col gap-3 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 GripPoint Tyres. Concept project.</p>
          <p>Fictional brand · Placeholder details · Static export</p>
        </div>
      </footer>
    </main>
  );
}
