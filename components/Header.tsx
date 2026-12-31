import { site } from "@/data/site";

export function Header() {
  return (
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
        <a href={`tel:${site.phone}`} className="rounded-full bg-grip px-4 py-2 text-sm font-black text-ink transition hover:bg-yellow-300">
          Call now
        </a>
      </div>
    </header>
  );
}
