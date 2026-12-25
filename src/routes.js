import { index, layout, route } from "@react-router/dev/routes";
export default [
  layout("layouts/MainLayout.jsx", [
    index("pages/Home.jsx"),
    route("services", "pages/Services.jsx"),
    route("realisations", "pages/Projects.jsx"),
    route("a-propos", "pages/About.jsx"),
    route("contact", "pages/Contact.jsx"),
    route("devis", "pages/Quote.jsx"),
    route("merci", "pages/Thanks.jsx"),
    route("*", "pages/NotFound.jsx"),
  ]),
];
