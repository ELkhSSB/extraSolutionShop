import { Link } from "react-router";
import { BadgeCheck, Lightbulb, Handshake, Smile, ArrowRight } from "lucide-react";
import HeroSlider from "../components/HeroSlider";
import QuoteButton from "../components/QuoteButton";
import { services } from "../data/services";

const reasons = [
  [BadgeCheck, "Qualité", "Du matériel et des installations fiables."],
  [Lightbulb, "Innovation", "Des technologies modernes et intelligentes."],
  [Handshake, "Accompagnement", "Conseil, installation et maintenance."],
  [Smile, "Satisfaction client", "Un service orienté vers vos besoins."],
];

export const meta = () => [
  { title: "Sécurité, réseaux et domotique au Maroc | Smart Domo Tech" },
  { name: "description", content: "Réseaux, vidéosurveillance, alarmes, incendie et domotique au Maroc. Demandez votre devis à Smart Domo Tech." },
];

export default function Home() {
  return (
    <>
      <HeroSlider>
        <div className="mx-auto flex min-h-[34rem] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center md:min-h-[40rem]">
          <p className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold backdrop-blur">Technologie & Innovation à votre portée</p>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Solutions technologiques, <span className="bg-gradient-to-r from-orange to-rose bg-clip-text text-transparent">sécurité et automatisation</span>
          </h1>
          <p className="mt-5 max-w-2xl text-white/85">Des solutions professionnelles en électricité, réseaux informatiques, sécurité électronique et domotique.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <QuoteButton />
            <Link to="/services" className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold hover:bg-white/10">Voir nos services</Link>
          </div>
        </div>
      </HeroSlider>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-nuit">Nos services</h2>
          <p className="mt-3">Notre objectif est de vous accompagner avec des installations fiables, modernes et adaptées à vos besoins.</p>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, title, text, image, Icon }) => (
            <li key={slug} className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-nuit/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-bleu/20">
              <div className="overflow-hidden bg-givre">
                <img src={`/images/${image}`} alt={title} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="relative flex flex-1 flex-col p-5 pt-8">
                <span className="absolute -top-6 left-5 rounded-xl bg-gradient-to-br from-bleu to-rose p-3 text-white shadow-lg"><Icon className="h-5 w-5" /></span>
                <h3 className="text-sm font-bold text-nuit">{title}</h3>
                <p className="mt-2 mb-4 text-xs leading-relaxed">{text}</p>
                <Link to={`/devis?service=${slug}`} className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-bleu hover:gap-2">
                  Demander un devis <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-nuit px-4 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold">Pourquoi nous choisir ?</h2>
          <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(([Icon, t, d]) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <Icon className="h-8 w-8 text-orange" />
                <dt className="mt-4 font-bold">{t}</dt>
                <dd className="mt-2 text-sm text-white/75">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-nuit via-bleu to-rose px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">Un projet ? Parlons-en !</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">Contactez-nous pour obtenir une étude et un devis adapté à votre projet.</p>
          <Link to="/devis" className="mt-7 inline-block rounded-full bg-white px-7 py-3 text-sm font-bold text-nuit hover:bg-givre">Demander un devis</Link>
        </div>
      </section>
    </>
  );
}
