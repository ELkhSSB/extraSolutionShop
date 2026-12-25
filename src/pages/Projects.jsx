import Page, { seo } from "../components/Page";

export const meta = seo("Réalisations", "Les installations réalisées par Extra Solution Shop.");

// Ajouter les vraies photos : { title: "…", image: "/images/…" }
const projects = [];

export default function Projects() {
  return (
    <Page title="Réalisations">
      {projects.length === 0 && <p className="text-center">[À COMPLÉTER : photos des chantiers du client]</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <figure key={p.image}>
            <img src={p.image} alt={p.title} loading="lazy" className="aspect-video w-full rounded-lg object-cover" />
            <figcaption className="mt-2 font-medium">{p.title}</figcaption>
          </figure>
        ))}
      </div>
    </Page>
  );
}
