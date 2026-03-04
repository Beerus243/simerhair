export default function ServicesPage() {
  return (
    <main className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-10">
      <h1 className="mb-4 text-2xl font-bold">Services</h1>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <h2 className="mb-3 text-base font-semibold">Créer / Modifier un service</h2>
        <form className="space-y-3">
          <input
            placeholder="Nom"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4"
          />
          <input
            placeholder="Prix"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4"
          />
          <input
            placeholder="Commission %"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4"
          />
          <input
            placeholder="Durée (minutes)"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4"
          />
          <button className="h-12 w-full rounded-xl bg-[var(--primary)] text-base font-semibold text-white">
            Enregistrer service
          </button>
        </form>
      </section>
    </main>
  );
}
