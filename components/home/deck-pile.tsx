import Link from "next/link";
import { DeleteDeckForm } from "@/components/decks/delete-deck-form";

export type HomeDeck = { id: string; name: string; format: string };

export default function DeckPile({ id, name, format }: HomeDeck) {
  return (
    <article className="mx-auto w-full max-w-xs text-center">
      <Link href={`/dashboard/decks/${id}`} aria-label={`Abrir mazo ${name}`} className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet">
        <div aria-hidden="true" className="relative mx-auto h-40 w-52">
          <div className="absolute left-6 top-5 h-28 w-40 rotate-[-8deg] rounded-xl border border-lilac bg-plum shadow-lg" />
          <div className="absolute left-8 top-3 h-28 w-40 rotate-[6deg] rounded-xl border border-lilac bg-night shadow-lg" />
          <div className="absolute left-10 top-1 h-32 w-36 rounded-lg border-2 border-violet bg-parchment p-2 shadow-xl transition-transform group-hover:-translate-y-1"><div className="flex h-full items-end justify-center overflow-hidden rounded-md bg-gradient-to-b from-violet via-plum to-night"><div className="h-[74%] w-[68%] rounded-t-full border-x-2 border-t-2 border-peach/80 bg-night/35" /></div></div>
        </div>
        <h3 className="mt-4 font-[family-name:var(--font-cormorant)] text-2xl font-bold text-night">{name}</h3>
        <span className="mt-2 inline-flex rounded-full bg-night px-3 py-1 text-xs font-semibold capitalize text-parchment sm:text-sm">{format}</span>
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <Link href={`/dashboard/decks/${id}/edit`} className="inline-flex min-h-10 items-center px-3 text-sm font-semibold text-night underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">Editar</Link>
        <DeleteDeckForm deckId={id} />
      </div>
    </article>
  );
}
