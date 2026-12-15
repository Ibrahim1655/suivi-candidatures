import Link from "next/link";
import { notFound } from "next/navigation";
import FormulaireCandidature from "@/components/FormulaireCandidature";
import { getCandidature } from "@/lib/api";

export const metadata = { title: "Modifier – Candidatures" };

export default async function ModifierPage({ params }) {
  const { id } = await params;
  const candidature = await getCandidature(id);
  if (!candidature) notFound();

  return (
    <main className="container py-4" style={{ maxWidth: 800 }}>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link href="/candidatures">Tableau</Link></li>
          <li className="breadcrumb-item"><Link href={`/candidatures/${id}`}>{candidature.entreprise}</Link></li>
          <li className="breadcrumb-item active" aria-current="page">Modifier</li>
        </ol>
      </nav>
      <h1 className="mb-4">Modifier la candidature</h1>
      <FormulaireCandidature candidature={candidature} />
    </main>
  );
}
