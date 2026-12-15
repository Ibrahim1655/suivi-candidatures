import Link from "next/link";
import NavLink from "@/components/NavLink";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <Link href="/" className="navbar-brand fw-semibold">
          📋 Candidatures
        </Link>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink href="/">Accueil</NavLink>
          </li>
          <li className="nav-item">
            <NavLink href="/candidatures">Tableau</NavLink>
          </li>
          <li className="nav-item">
            <NavLink href="/candidatures/nouvelle">Ajouter</NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
