import Link from "next/link";

const sampleDecks = [
  { name: "Marea de ceniza", format: "Commander · 100/100", valid: true, art: "from-violet via-plum to-night" },
  { name: "Luz de luciérnaga", format: "Standard · 48/60", valid: false, art: "from-peach via-violet to-plum" },
  { name: "Guardián del umbral", format: "Standard · 60/60", valid: true, art: "from-plum via-night to-violet" },
] as const;

export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative isolate overflow-hidden bg-night text-parchment">
        <svg aria-hidden="true" viewBox="0 0 1440 650" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
          <g fill="var(--lilac)" opacity="0.65">
            <circle cx="145" cy="92" r="2" /><circle cx="310" cy="178" r="3" /><circle cx="560" cy="70" r="2" />
            <circle cx="820" cy="120" r="2" /><circle cx="1060" cy="64" r="2.5" /><circle cx="1290" cy="260" r="2" />
            <circle cx="90" cy="260" r="2" /><circle cx="1210" cy="185" r="2" />
          </g>
          <g fill="none" stroke="var(--lilac)" strokeOpacity="0.32" strokeWidth="2">
            <circle cx="720" cy="290" r="245" /><circle cx="720" cy="290" r="198" strokeDasharray="4 14" />
            <path d="M720 45 937 420H503Z" />
          </g>
          <path d="M0 430C120 360 220 340 330 390S520 460 640 380 860 320 980 390 1250 430 1440 360V650H0Z" fill="var(--plum)" />
          <path d="M0 500C180 440 300 460 460 480S760 430 940 460 1280 500 1440 450V650H0Z" fill="var(--violet)" opacity="0.72" />
          <path d="M0 570C220 530 420 560 700 540S1160 560 1440 530V650H0Z" fill="var(--night)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 text-center sm:px-8 sm:pt-20 lg:px-12">
          <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-lilac sm:text-sm">Grimorio de estrategia · desde tu mesa</p>
          <h1 className="mx-auto max-w-4xl leading-tight">
            <span className="block font-[family-name:var(--font-cinzel-decorative)] text-4xl font-bold tracking-tight text-parchment sm:text-6xl lg:text-7xl">ArcaneStack</span>
            <span className="mt-3 block font-serif text-3xl font-semibold text-peach sm:text-5xl">Tu mazo, listo para jugar</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-lilac sm:text-lg sm:leading-8">Construye, consulta y analiza tus mazos en un solo espacio.</p>
          <Link href="/dashboard/decks/new" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-sm border-2 border-night bg-peach px-6 py-3 text-center text-sm font-bold text-night transition-colors hover:bg-parchment focus-visible:outline-parchment sm:text-base">
            Crear mi primer mazo
          </Link>

          <div aria-hidden="true" className="relative z-20 mx-auto mt-10 h-56 max-w-xl sm:mt-12 sm:h-64">
            {[-1, 0, 1].map((position) => (
              <div
                key={position}
                className={`absolute top-7 h-40 w-28 overflow-hidden rounded-lg border-2 border-peach bg-parchment p-2 text-left shadow-2xl sm:top-5 sm:h-56 sm:w-40 sm:p-3 ${position === 0 ? "left-1/2 z-10 -translate-x-1/2" : position < 0 ? "left-[calc(50%-7rem)] -rotate-12 sm:left-[calc(50%-10rem)]" : "left-[calc(50%+1.75rem)] rotate-12 sm:left-[calc(50%+2.5rem)]"}`}
              >
                <div className="flex items-center justify-between border-b border-night/20 pb-1 font-mono text-[0.45rem] font-semibold uppercase tracking-wider text-night sm:text-[0.6rem]"><span>Arcane</span><span>✦</span></div>
                <div className={`my-2 h-24 rounded-sm bg-gradient-to-br sm:my-3 sm:h-32 ${position < 0 ? "from-violet via-plum to-night" : position === 0 ? "from-peach via-violet to-plum" : "from-plum via-night to-violet"}`}>
                  <div className="flex h-full items-center justify-center text-3xl text-peach/90 sm:text-5xl">✦</div>
                </div>
                <div className="space-y-1"><span className="block h-1 w-4/5 rounded bg-night/60" /><span className="block h-1 w-3/5 rounded bg-night/40" /></div>
              </div>
            ))}
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute bottom-[-1px] left-0 z-30 h-[60px] w-full">
          <path d="M0 60V22L40 30 85 18 130 32 170 20 215 34 260 16 300 28 350 36 395 20 440 30 480 14 530 28 575 36 620 18 665 30 710 22 760 34 800 16 850 30 895 38 940 20 985 30 1030 14 1075 28 1120 36 1165 18 1210 32 1255 22 1300 34 1345 18 1390 30 1440 20V60Z" fill="var(--parchment)" />
        </svg>
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-12">
        <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute left-1/2 top-10 h-[28rem] w-[28rem] max-w-full -translate-x-1/2 text-lilac opacity-40">
          <circle cx="300" cy="300" r="290" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 12" />
          <circle cx="300" cy="300" r="240" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <div className="relative z-10">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Mazos de ejemplo</p>
          <h2 className="font-serif text-4xl font-bold text-night sm:text-5xl">Tu mesa de juego</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">Cada idea encuentra su lugar: reúne tus cartas, revisa el formato y vuelve a la partida con tu estrategia a mano.</p>
          <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {sampleDecks.map((deck) => (
              <article key={deck.name} className="mx-auto w-full max-w-xs">
                <div aria-hidden="true" className="relative mx-auto h-40 w-52">
                  <div className="absolute left-6 top-5 h-28 w-40 rotate-[-8deg] rounded-xl border border-lilac bg-plum shadow-lg" />
                  <div className="absolute left-8 top-3 h-28 w-40 rotate-[6deg] rounded-xl border border-lilac bg-night shadow-lg" />
                  <div className="absolute left-10 top-1 h-32 w-36 rounded-lg border-2 border-violet bg-parchment p-2 shadow-xl">
                    <div className={`h-full rounded-md bg-gradient-to-br ${deck.art}`}><div className="flex h-full items-center justify-center text-4xl text-peach">✦</div></div>
                  </div>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-bold text-night">{deck.name}</h3>
                <span className="mt-2 inline-flex rounded-full bg-night px-3 py-1 text-xs font-semibold text-parchment sm:text-sm">{deck.format}</span>
                <p className="mt-3 text-sm font-semibold text-night">{deck.valid ? "Mazo válido" : "Faltan 12 cartas"}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
