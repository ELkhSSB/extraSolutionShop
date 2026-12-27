import { Link } from "react-router";
import { ArrowRight, ArrowUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company, nav } from "../data/company";
import { services } from "../data/services";

const link = "group inline-flex items-center gap-2 text-white/70 transition hover:text-white";
const arrow = "h-3 w-3 -translate-x-1 text-orange opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100";
const heading = "mb-5 text-sm font-bold uppercase tracking-widest text-orange";

export default function Footer() {
  const wa = company.whatsapp.replace(/^212(\d{3})(\d{6})$/, "+212 $1-$2");
  const contacts = [
    [MessageCircle, wa, `https://wa.me/${company.whatsapp}`],
    company.phone && [Phone, company.phone, `tel:${company.phone}`],
    company.email && [Mail, company.email, `mailto:${company.email}`],
    company.address && [MapPin, company.address],
  ].filter(Boolean);

  return (
    <footer className="relative overflow-hidden bg-nuit text-sm text-white">
      <div className="h-1 bg-gradient-to-r from-bleu via-rose to-orange" />
      <div aria-hidden="true" className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-bleu/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-rose/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr]">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3 shadow-lg shadow-bleu/40">
            <img src="/images/logo-dt.png" alt="" className="h-16 w-auto" />
          </div>
          <p className="mt-4 font-titre text-xl font-bold">{company.name}</p>
          <p className="mt-2 max-w-xs text-white/70">{company.slogan}</p>
          <Link to="/devis" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-bleu to-rose px-6 py-3 font-bold shadow-lg shadow-bleu/30 transition hover:-translate-y-0.5">
            Demander un devis <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <nav aria-label="Pages">
          <h2 className={heading}>Navigation</h2>
          <ul className="space-y-3">
            {nav.map(([to, label]) => <li key={to}><Link to={to} className={link}><ArrowRight className={arrow} />{label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className={heading}>Nos services</h2>
          <ul className="space-y-3">
            {services.map((s) => <li key={s.slug}><Link to={`/services#${s.slug}`} className={link}><ArrowRight className={arrow} />{s.title}</Link></li>)}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Contact</h2>
          <ul className="space-y-3">
            {contacts.map(([Icon, text, href]) => {
              const Tag = href ? "a" : "div";
              return (
                <li key={text}>
                  <Tag href={href} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-orange/60 hover:bg-white/10">
                    <span className="rounded-xl bg-gradient-to-br from-bleu to-rose p-2"><Icon className="h-4 w-4" /></span>
                    <span className="break-all">{text}</span>
                  </Tag>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 pb-24 text-white/60 sm:pr-24 sm:pb-6">
          <p>© {new Date().getFullYear()} {company.name}. Tous droits réservés.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-2 hover:text-white">
            Haut de page <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
