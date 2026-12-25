import { Link } from "react-router";
import { company, nav } from "../data/company";

export default function Footer() {
  const info = [company.phone, company.email, company.address].filter(Boolean);
  return (
    <footer className="bg-nuit text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div><p className="font-bold">{company.name}</p><p>{company.slogan}</p></div>
        <nav className="flex flex-col gap-1">{nav.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</nav>
        <div>{info.length ? info.map((i) => <p key={i}>{i}</p>) : <p>[À COMPLÉTER : coordonnées]</p>}</div>
      </div>
    </footer>
  );
}
