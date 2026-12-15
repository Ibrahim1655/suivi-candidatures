import Link from "next/link";
import Tableau from "@/components/Tableau";
import { getCandidatures } from "@/lib/api";

export const metadata = { title: "Tableau – Candidatures" };

export default async function CandidaturesPage() {
  const candidatures = await getCandidatures();

  return (
    <main className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Mes candidatures</h1>
          <p className="mt-1 text-slate-500">Faites avancer chaque candidature avec les flèches.</p>
        </div>
        <Link href="/candidatures/nouvelle" className="btn btn-primaire">
          + Nouvelle candidature
        </Link>
      </div>
      <Tableau candidatures={candidatures} />
    </main>
  );
}
