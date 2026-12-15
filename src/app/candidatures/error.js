"use client";

export default function Error({ error, reset }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-700">
        <span>{error.message}</span>
        <button className="btn btn-danger" onClick={reset}>
          Réessayer
        </button>
      </div>
    </main>
  );
}
