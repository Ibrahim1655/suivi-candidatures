"use client";

export default function Error({ error, reset }) {
  return (
    <main className="container py-4">
      <div className="alert alert-danger d-flex justify-content-between align-items-center">
        <span>{error.message}</span>
        <button className="btn btn-outline-danger btn-sm" onClick={reset}>
          Réessayer
        </button>
      </div>
    </main>
  );
}
