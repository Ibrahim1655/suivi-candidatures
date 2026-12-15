import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Candidatures",
  description: "Suivi de mes candidatures de stage et d'alternance",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-light d-flex flex-column min-vh-100">
        <Navbar />
        <div className="flex-grow-1">{children}</div>
        <footer className="py-3 text-center text-body-secondary small border-top bg-white">
          Projet Next.js · Ibrahim Drame
        </footer>
      </body>
    </html>
  );
}
