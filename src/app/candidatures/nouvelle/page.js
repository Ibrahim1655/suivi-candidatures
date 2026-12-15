import FormulaireCandidature from "@/components/FormulaireCandidature";

export const metadata = { title: "Nouvelle candidature – Candidatures" };

export default function NouvellePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Nouvelle candidature</h1>
      <p className="mb-6 mt-1 text-slate-500">Les champs marqués d&apos;une * sont obligatoires.</p>
      <FormulaireCandidature />
    </main>
  );
}
