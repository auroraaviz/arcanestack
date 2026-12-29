import Hero from "@/components/home/hero";
import TableSection from "@/components/home/table-section";

export default function Home() {
  return <main className="flex-1"><Hero actionHref="/register" actionLabel="Crear cuenta" secondaryHref="/login" secondaryLabel="Entrar" /><TableSection decks={[]} /></main>;
}
