import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  // Préparer ces bibliothèques dès le démarrage évite de charger React en double.
  optimizeDeps: {
    include: ["react", "react-dom", "react-dom/client", "react/jsx-runtime",
      "react/jsx-dev-runtime", "react-router", "react-router/dom", "lucide-react"],
  },
});
