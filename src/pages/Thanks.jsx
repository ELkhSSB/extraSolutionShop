import Page, { seo } from "../components/Page";
export const meta = seo("Message envoyé", "Confirmation d’envoi.");
export default function Thanks() {
  return <Page title="Merci !"><p className="text-center text-lg">Votre demande a bien été envoyée.</p></Page>;
}
