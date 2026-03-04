const clients = [
  { name: "Aline", visits: 5, spent: "180$", lastVisit: "12 mars" },
  { name: "Nadia", visits: 3, spent: "95$", lastVisit: "10 mars" },
];

export default function ClientsPage() {
  return (
    <main className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-10">
      <h1 className="mb-4 text-2xl font-bold">Clients</h1>

      <section className="space-y-3">
        {clients.map((client) => (
          <article
            key={client.name}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <h2 className="mb-2 text-lg font-semibold">{client.name}</h2>
            <div className="space-y-1 text-sm text-[var(--muted)]">
              <p>Visites : {client.visits}</p>
              <p>Total dépensé : {client.spent}</p>
              <p>Dernière visite : {client.lastVisit}</p>
            </div>
            <div className="mt-3 rounded-xl border border-[var(--border)] px-3 py-2 text-sm">
              Historique factures : #00021, #00014, #00008
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
