import Page, { seo } from "../components/Page";
import RequestForm from "../components/RequestForm";

export const meta = seo("Demande de devis", "Demandez un devis pour votre projet de sécurité ou de réseau au Maroc.");

export default function Quote() {
  return <Page title="Demande de devis"><div className="mx-auto max-w-2xl"><RequestForm type="devis" /></div></Page>;
}
