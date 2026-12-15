import { STYLES } from "@/lib/constantes";

export default function Badge({ statut }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STYLES[statut].badge}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${STYLES[statut].point}`} />
      {statut}
    </span>
  );
}
