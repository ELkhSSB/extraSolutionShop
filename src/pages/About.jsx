import Page, { seo } from "../components/Page";
import QuoteButton from "../components/QuoteButton";

export const meta = seo("À propos", "Découvrez Extra Solution Shop, sécurité électronique et réseaux au Maroc.");

const blocks = [
  ["Présentation", "Extra Solution Shop propose des solutions professionnelles en électricité, réseaux informatiques, sécurité électronique et domotique."],
  ["Historique et expérience", "[À COMPLÉTER : année de création et parcours]"],
  ["Mission et valeurs", "Des solutions fiables, un service extra. [À COMPLÉTER : valeurs]"],
  ["Expertise technique", "[À COMPLÉTER : compétences et marques maîtrisées]"],
  ["Secteurs accompagnés", "[À COMPLÉTER : secteurs réellement servis]"],
];

export default function About() {
  return (
    <Page title="À propos">
      <div className="grid gap-6 md:grid-cols-2">
        {blocks.map(([t, text]) => (
          <section key={t} className="rounded-lg bg-givre p-6"><h2 className="text-xl font-bold text-nuit">{t}</h2><p className="mt-2">{text}</p></section>
        ))}
      </div>
      <div className="mt-10 text-center"><QuoteButton /></div>
    </Page>
  );
}
