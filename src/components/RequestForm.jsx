import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { services } from "../data/services";
import { company } from "../data/company";

const field = "mt-1 w-full rounded-md border border-slate-300 p-3";

// Les deux formulaires ("devis" et "contact") préparent un message WhatsApp.
export default function RequestForm({ type }) {
  const quote = type === "devis";
  const [params] = useSearchParams();
  const [service, setService] = useState("");
  useEffect(() => setService(params.get("service") || ""), [params]);

  function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const lines = [
      quote ? "Bonjour, je souhaite demander un devis." : "Bonjour, je vous contacte depuis votre site.",
      "",
      `Nom : ${d.nom}`,
      d.entreprise ? `Entreprise : ${d.entreprise}` : null,
      `Téléphone : ${d.telephone}`,
      `Email : ${d.email}`,
      quote ? `Service : ${services.find((s) => s.slug === d.service)?.title}` : null,
      `${quote ? "Besoin" : "Message"} : ${d.message}`,
      d.budget ? `Budget indicatif : ${d.budget}` : null,
    ].filter((line) => line !== null);
    window.location.assign(`https://wa.me/${company.quoteWhatsapp}?text=${encodeURIComponent(lines.join("\n"))}`);
  }

  const input = (name, label, props = {}) => (
    <label className="block font-medium text-nuit">{label}
      <input name={name} className={field} required {...props} />
    </label>
  );

  return (
    <form name={type} onSubmit={submit} className="grid gap-4">
      {input("nom", "Nom et prénom", { autoComplete: "name" })}
      {quote && input("entreprise", "Entreprise", { required: false })}
      {input("telephone", "Téléphone", { type: "tel", pattern: "[+0-9 ().\\-]{8,20}", title: "8 à 20 chiffres" })}
      {input("email", "Adresse email", { type: "email" })}
      {quote && (
        <label className="block font-medium text-nuit">Service souhaité
          <select name="service" className={field} required value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">Choisir…</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
        </label>
      )}
      <label className="block font-medium text-nuit">{quote ? "Description du besoin" : "Message"}
        <textarea name="message" rows="5" className={field} required />
      </label>
      {quote && input("budget", "Budget indicatif (facultatif)", { required: false })}
      <button type="submit" className="rounded-md rounded-full bg-gradient-to-r from-bleu to-rose p-3 font-bold text-white">
        Envoyer sur WhatsApp
      </button>
    </form>
  );
}
