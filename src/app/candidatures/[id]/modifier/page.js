import { notFound } from "next/navigation";
import FilAriane from "@/components/FilAriane";
import FormulaireCandidature from "@/components/FormulaireCandidature";
import { getCandidature } from "@/lib/api";

export const metadata = { title: "Modifier – Candidatures" };

export default async function ModifierPage({ params }) {
  const { id } = await params;
  const candidature = await getCandidature(id);
  if (!candidature) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <FilAriane liens={[{ href: "/candidatures", label: "Tableau" }, { href: `/candidatures/${id}`, label: candidature.entreprise }, { label: "Modifier" }]} />
      <h1 className="mb-6 text-3xl font-extrabold">Modifier la candidature</h1>
      <FormulaireCandidature candidature={candidature} />
    </main>
  );
}
