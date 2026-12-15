import FormulaireCandidature from "@/components/FormulaireCandidature";

export const metadata = { title: "Nouvelle candidature – Candidatures" };

export default function NouvellePage() {
  return (
    <main className="container py-4" style={{ maxWidth: 800 }}>
      <h1 className="mb-4">Nouvelle candidature</h1>
      <FormulaireCandidature />
    </main>
  );
}
