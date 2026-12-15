import { couleurAvatar } from "@/lib/constantes";

// Pastille avec l'initiale de l'entreprise
export default function Avatar({ nom, grand = false }) {
  const taille = grand ? "h-14 w-14 rounded-2xl text-2xl" : "h-9 w-9 rounded-lg text-sm";
  return (
    <span
      className={`flex shrink-0 items-center justify-center font-bold ${taille} ${couleurAvatar(nom)}`}
      aria-hidden="true"
    >
      {nom.charAt(0).toUpperCase()}
    </span>
  );
}
