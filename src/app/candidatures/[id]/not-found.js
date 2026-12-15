import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container py-5 text-center">
      <h1>Candidature introuvable</h1>
      <p className="text-body-secondary">Elle a peut-être été supprimée, ou l&apos;adresse est incorrecte.</p>
      <Link href="/candidatures" className="btn btn-primary">Retour au tableau</Link>
    </main>
  );
}
