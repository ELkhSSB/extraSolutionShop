import Page, { seo } from "../components/Page";
import QuoteButton from "../components/QuoteButton";
import { services } from "../data/services";

export const meta = seo("Nos services", "Réseaux, vidéosurveillance, alarmes, incendie, portes automatiques et domotique au Maroc.");

export default function Services() {
  return (
    <Page title="Nos services">
      <div className="grid gap-6 md:grid-cols-2">
        {services.map(({ slug, title, text, image, items }) => (
            <article key={slug} id={slug} className="overflow-hidden rounded-lg border border-slate-200">
              <img src={`/images/${image}`} alt={title} loading="lazy" className="aspect-video w-full bg-givre object-cover" />
              <div className="p-5">
                <h2 className="text-xl font-bold text-nuit">{title}</h2>
                <p className="mt-2">{text}</p>
                <ul className="my-3 list-disc pl-5">{items.map((b) => <li key={b}>{b}</li>)}</ul>
                <QuoteButton service={slug} />
              </div>
            </article>
        ))}
      </div>
    </Page>
  );
}
