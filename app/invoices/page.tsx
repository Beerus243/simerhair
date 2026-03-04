const invoices = [
  { number: "#00023", amount: "35$", status: "Payé", time: "12:45" },
  { number: "#00022", amount: "20$", status: "Payé", time: "11:20" },
  { number: "#00021", amount: "18$", status: "Payé", time: "10:10" },
];

export default function InvoicesPage() {
  return (
    <main className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-10">
      <h1 className="mb-4 text-2xl font-bold">Historique Factures</h1>

      <div className="mb-4">
        <input
          type="date"
          className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4"
        />
      </div>

      <section className="space-y-2">
        {invoices.map((invoice) => (
          <article
            key={invoice.number}
            className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-3"
          >
            <p className="font-semibold">{invoice.number}</p>
            <p>{invoice.amount}</p>
            <p className="text-[var(--success)]">{invoice.status}</p>
            <p className="text-[var(--muted)]">{invoice.time}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
