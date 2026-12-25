import { Outlet } from "react-router";
import { MessageCircle } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { company } from "../data/company";

export default function MainLayout() {
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <Footer />
      {company.whatsapp && (
        <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"
          className="fixed right-4 bottom-4 rounded-full bg-green-600 p-4 text-white shadow-lg">
          <MessageCircle />
        </a>
      )}
    </>
  );
}
