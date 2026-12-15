import Link from "next/link";
import Tableau from "@/components/Tableau";
import { getCandidatures } from "@/lib/api";

export const metadata = { title: "Tableau – Candidatures" };

export default async function CandidaturesPage() {
  const candidatures = await getCandidatures();

  return (
    <main className="container-fluid px-4 py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Mes candidatures</h1>
        <Link href="/candidatures/nouvelle" className="btn btn-primary">
          + Nouvelle candidature
        </Link>
      </div>
      <Tableau candidatures={candidatures} />
    </main>
  );
}
