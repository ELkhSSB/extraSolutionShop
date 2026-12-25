import { Link } from "react-router";
export default function QuoteButton({ service, className = "" }) {
  return (
    <Link to={service ? `/devis?service=${service}` : "/devis"}
      className={`inline-block rounded-md bg-orange px-5 py-3 font-semibold text-nuit hover:brightness-110 ${className}`}>
      Demander un devis
    </Link>
  );
}
