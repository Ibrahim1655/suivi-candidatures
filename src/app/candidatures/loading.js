export default function Loading() {
  return (
    <div className="flex justify-center py-24" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      <span className="sr-only">Chargement…</span>
    </div>
  );
}
