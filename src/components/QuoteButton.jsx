import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export default function QuoteButton({ service, className = "" }) {
  return (
    <Link to={service ? `/devis?service=${service}` : "/devis"}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-bleu to-rose px-6 py-3 text-sm font-bold text-white shadow-lg shadow-bleu/30 transition hover:-translate-y-0.5 hover:brightness-110 ${className}`}>
      Demander un devis <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
