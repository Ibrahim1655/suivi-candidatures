import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl">🔍</p>
      <h1 className="mt-4 text-3xl font-extrabold">Candidature introuvable</h1>
      <p className="mt-2 text-slate-500">Elle a peut-être été supprimée, ou l&apos;adresse est incorrecte.</p>
      <Link href="/candidatures" className="btn btn-primaire mt-6">Retour au tableau</Link>
    </main>
  );
}
