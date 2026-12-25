import { Link } from "react-router";
import QuoteButton from "../components/QuoteButton";
import { services } from "../data/services";

const reasons = [
  ["Qualité", "Du matériel et des installations fiables."],
  ["Innovation", "Des technologies modernes et intelligentes."],
  ["Accompagnement", "Conseil, installation et maintenance."],
  ["Satisfaction client", "Un service orienté vers vos besoins."],
];

export const meta = () => [
  { title: "Sécurité, réseaux et domotique au Maroc | Extra Solution Shop" },
  { name: "description", content: "Réseaux, vidéosurveillance, alarmes, incendie et domotique au Maroc. Demandez votre devis à Extra Solution Shop." },
];

export default function Home() {
  return (
    <>
      <section className="bg-nuit bg-cover bg-center text-white"
        style={{ backgroundImage: "linear-gradient(rgba(10,31,77,0.7), rgba(10,31,77,0.7)), url(/images/hero2.jpeg)" }}>
        <div className="mx-auto flex min-h-[28rem] max-w-6xl items-center justify-center px-4 py-16 md:min-h-[34rem]">
          <div className="max-w-3xl text-center">
            <h1 className="text-4xl font-extrabold md:text-5xl">Solutions technologiques, sécurité et automatisation</h1>
            <p className="mt-4 text-lg">Des solutions professionnelles en électricité, réseaux informatiques, sécurité électronique et domotique.</p>
            <QuoteButton className="mt-8" />
          </div>
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-4 pt-14 text-center text-lg">Notre objectif est de vous accompagner avec des installations fiables, modernes et adaptées à vos besoins.</p>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold text-nuit">Nos services</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, title, text, Icon, image }) => (
            <li key={slug} className="rounded-lg border border-slate-200 p-5 hover:border-bleu">
              <div className="relative grid aspect-video place-items-center rounded-md bg-givre">
                <Icon className="h-10 w-10 text-bleu" />
                <div role="img" aria-label={title} className="absolute inset-0 rounded-md bg-cover bg-center"
                  style={{ backgroundImage: `url(/images/${slug}.jpg)` }} />
              </div>
              <h3 className="mt-3 font-bold text-nuit">{title}</h3>
              <p className="mt-1">{text}</p>
              <Link to={`/devis?service=${slug}`} className="mt-3 inline-block font-semibold text-bleu underline">Demander un devis</Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-center text-3xl font-bold text-nuit">Pourquoi nous choisir ?</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(([t, d]) => (
            <div key={t} className="rounded-lg bg-givre p-5"><dt className="font-bold text-bleu">{t}</dt><dd className="mt-1">{d}</dd></div>
          ))}
        </dl>
      </section>

      <section className="bg-givre px-4 py-14 text-center">
        <h2 className="mb-2 text-2xl font-bold text-nuit">Un projet ? Parlons-en !</h2>
        <p className="mb-6">Contactez-nous pour obtenir une étude et un devis adapté à votre projet.</p>
        <QuoteButton />
      </section>
    </>
  );
}
