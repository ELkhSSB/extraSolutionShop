import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X, Phone } from "lucide-react";
import { company, nav } from "../data/company";
import QuoteButton from "./QuoteButton";

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = nav.map(([to, label]) => (
    <NavLink key={to} to={to} onClick={() => setOpen(false)}
      className={({ isActive }) => `py-2 font-medium ${isActive ? "text-bleu" : "text-nuit hover:text-bleu"}`}>
      {label}
    </NavLink>
  ));
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-extrabold italic text-nuit">
          <img src="/images/logo.png" alt="" className="h-11 w-auto" />
          <span>EXTRA <span className="text-bleu">SOLUTION</span> <span className="text-orange">SHOP</span></span>
        </Link>
        <nav className="hidden gap-6 lg:flex">{links}</nav>
        <div className="hidden items-center gap-4 lg:flex">
          {company.phone && <a href={`tel:${company.phone}`} aria-label="Appeler"><Phone /></a>}
          <QuoteButton />
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav className="flex flex-col px-4 pb-4 lg:hidden">{links}<QuoteButton className="mt-2 text-center" /></nav>}
    </header>
  );
}
