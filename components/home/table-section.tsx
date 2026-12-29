import Link from "next/link";
import DeckPile, { type HomeDeck } from "@/components/home/deck-pile";

type TableSectionProps = { decks: HomeDeck[]; emptyAction?: { href: string; label: string } };

function EmptyPile() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-40 w-52">
      <div className="absolute left-6 top-5 h-28 w-40 rotate-[-8deg] rounded-xl border border-lilac bg-plum shadow-lg" />
      <div className="absolute left-8 top-3 h-28 w-40 rotate-[6deg] rounded-xl border border-lilac bg-night shadow-lg" />
      <div className="absolute left-10 top-1 h-32 w-36 rounded-lg border-2 border-violet bg-parchment p-2 shadow-xl"><div className="flex h-full items-center justify-center rounded-md border border-dashed border-violet bg-parchment text-4xl text-violet">✦</div></div>
    </div>
  );
}

export default function TableSection({ decks, emptyAction = { href: "/register", label: "Crear cuenta" } }: TableSectionProps) {
  return (
    <section className="relative mx-auto w-full max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-12">
      <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute left-1/2 top-10 h-[28rem] w-[28rem] max-w-full -translate-x-1/2 text-lilac opacity-40"><circle cx="300" cy="300" r="290" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 12" /><circle cx="300" cy="300" r="240" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      <div className="relative z-10">
        <h2 className="font-serif text-4xl font-bold text-night sm:text-5xl">Tu mesa de juego</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">Cada idea encuentra su lugar: reúne tus cartas, revisa el formato y vuelve a la partida con tu estrategia a mano.</p>
        {decks.length ? <div className="mt-12 grid min-w-0 grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">{decks.map((deck) => <DeckPile key={deck.id} {...deck} />)}</div> : <div className="mx-auto mt-10 max-w-md"><EmptyPile /><p className="mt-4 font-serif text-2xl font-semibold text-night">Aquí aparecerán tus mazos</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Link href={emptyAction.href} className="inline-flex min-h-11 items-center justify-center rounded-sm border-2 border-night bg-night px-5 py-2 text-sm font-semibold text-parchment hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">{emptyAction.label}</Link>{emptyAction.href === "/register" ? <Link href="/login" className="inline-flex min-h-11 items-center justify-center rounded-sm border-2 border-violet bg-parchment px-5 py-2 text-sm font-semibold text-night hover:bg-lilac/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">Entrar</Link> : null}</div></div>}
      </div>
    </section>
  );
}
