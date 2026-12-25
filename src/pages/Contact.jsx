import Page, { seo } from "../components/Page";
import RequestForm from "../components/RequestForm";
import { company } from "../data/company";

export const meta = seo("Contact", "Contactez Extra Solution Shop par formulaire ou sur WhatsApp.");

export default function Contact() {
  return (
    <Page title="Contact">
      <div className="grid gap-10 md:grid-cols-2">
        <RequestForm type="contact" />
        <div className="space-y-3">
          <p><a className="font-semibold text-bleu underline" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp : +212 774-767863</a></p>
          <p>Téléphone : {company.phone ? <a href={`tel:${company.phone}`}>{company.phone}</a> : "[À COMPLÉTER]"}</p>
          <p>Email : {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : "[À COMPLÉTER]"}</p>
          <p>Adresse : {company.address || "[À COMPLÉTER]"}</p>
          {company.address ? (
            <iframe title="Plan d’accès" loading="lazy" className="h-72 w-full rounded-lg border-0"
              src={`https://www.google.com/maps?q=${encodeURIComponent(company.address)}&output=embed`} />
          ) : (
            <div className="grid h-72 place-items-center rounded-lg bg-givre">La carte apparaîtra avec l’adresse</div>
          )}
        </div>
      </div>
    </Page>
  );
}
