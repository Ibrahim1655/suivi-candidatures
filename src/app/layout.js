import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata = {
  title: "Candidatures",
  description: "Suivi de mes candidatures de stage et d'alternance",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="py-6 text-center text-sm text-slate-400">Projet Next.js · Ibrahim Drame</footer>
      </body>
    </html>
  );
}
