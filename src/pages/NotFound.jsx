import { Link } from "react-router";
import Page, { seo } from "../components/Page";
export const meta = seo("Page introuvable", "Cette page n’existe pas.");
export default function NotFound() {
  return <Page title="Page introuvable"><p className="text-center"><Link to="/" className="text-bleu underline">Retour à l’accueil</Link></p></Page>;
}
