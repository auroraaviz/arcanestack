import { redirect } from "next/navigation";
import { connection } from "next/server";
import { listDecks, type Deck } from "@/lib/data/decks";
import { getCurrentUser } from "@/lib/supabase/auth";
import Hero from "@/components/home/hero";
import TableSection from "@/components/home/table-section";

export const instant = false;

export default async function DashboardPage() {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  let decks: Deck[] = [];
  let hasLoadError = false;
  try {
    decks = await listDecks();
  } catch {
    hasLoadError = true;
  }

  return (
    <main className="flex-1 bg-page">
      <Hero actionHref="/dashboard/decks/new" actionLabel="Crear mazo" />
      <section className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-forest">El grimorio</p>
            <h1 className="mt-3 font-serif text-5xl font-medium leading-none tracking-tight text-ink sm:text-6xl">Mis mazos</h1>
          </div>
          <p className="font-mono text-xs text-ink-muted sm:pb-1">{user.email}</p>
        </div>
        {hasLoadError ? (
          <div role="alert" className="mt-8 border border-line bg-paper p-6 sm:p-8">
            <p className="text-ink">No se pudieron cargar tus mazos. Inténtalo de nuevo.</p>
            <a href="/dashboard" className="mt-4 inline-flex min-h-10 items-center font-semibold text-forest-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest">Reintentar</a>
          </div>
        ) : decks.length ? (
          <TableSection decks={decks.map(({ id, name, format }) => ({ id, name, format }))} />
        ) : <TableSection decks={[]} emptyAction={{ href: "/dashboard/decks/new", label: "Crear mi primer mazo" }} />}
      </section>
    </main>
  );
}
