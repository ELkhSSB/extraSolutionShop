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
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img src="/images/logo-sdt2.png" alt="" className="h-12 w-auto sm:h-16" />
          <span className="font-titre leading-tight">
            <span className="block text-lg font-bold whitespace-nowrap text-nuit sm:text-xl">
              Smart <span className="text-[#8b1fd6]">Domo</span> <span className="text-[#0a6fe8]">Tech</span>
            </span>
            <span className="hidden text-[11px] text-slate-500 sm:block">{company.slogan}</span>
          </span>
        </Link>
        <nav className="hidden gap-5 text-sm lg:flex">{links}</nav>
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
