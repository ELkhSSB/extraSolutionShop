import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { services } from "../data/services";
import { company } from "../data/company";

const field = "mt-1 w-full rounded-md border border-slate-300 p-3";

// "devis" : message WhatsApp. "contact" : Netlify Forms.
export default function RequestForm({ type }) {
  const quote = type === "devis";
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [service, setService] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => setService(params.get("service") || ""), [params]);

  function sendWhatsapp(form) {
    const d = Object.fromEntries(new FormData(form));
    const lines = [
      "Bonjour, je souhaite demander un devis.",
      "",
      `Nom : ${d.nom}`,
      d.entreprise ? `Entreprise : ${d.entreprise}` : null,
      `Téléphone : ${d.telephone}`,
      `Email : ${d.email}`,
      `Service : ${services.find((s) => s.slug === d.service)?.title}`,
      `Besoin : ${d.message}`,
      d.budget ? `Budget indicatif : ${d.budget}` : null,
    ].filter((line) => line !== null);
    window.location.assign(`https://wa.me/${company.quoteWhatsapp}?text=${encodeURIComponent(lines.join("\n"))}`);
  }

  async function submit(e) {
    e.preventDefault();
    if (quote) return sendWhatsapp(e.target);
    const body = new URLSearchParams(new FormData(e.target)).toString();
    setStatus("sending");
    try {
      const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      if (!res.ok) throw new Error(res.status);
      navigate("/merci");
    } catch {
      setStatus("error");
    }
  }

  const input = (name, label, props = {}) => (
    <label className="block font-medium text-nuit">{label}
      <input name={name} className={field} required {...props} />
    </label>
  );

  return (
    <form name={type} method="POST" data-netlify={quote ? undefined : "true"} data-netlify-honeypot={quote ? undefined : "bot-field"} onSubmit={submit} className="grid gap-4">
      <input type="hidden" name="form-name" value={type} />
      <p hidden><input name="bot-field" /></p>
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
      <button disabled={status === "sending"} className="rounded-md rounded-full bg-gradient-to-r from-bleu to-rose p-3 font-bold text-white disabled:opacity-60">
        {status === "sending" ? "Envoi…" : quote ? "Envoyer sur WhatsApp" : "Envoyer"}
      </button>
      {status === "error" && <p role="alert" className="text-red-700">L’envoi a échoué. Réessayez ou contactez-nous sur WhatsApp.</p>}
    </form>
  );
}
