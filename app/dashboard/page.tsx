import Link from "next/link";

const cards = [
  { label: "CA Aujourd’hui", value: "240 $", trend: "+12%" },
  { label: "CA Semaine", value: "1 120 $", trend: "+8%" },
  { label: "CA Mois", value: "4 300 $", trend: "+15%" },
  { label: "CA Année", value: "39 800 $", trend: "+21%" },
];

const recentInvoices = [
  { id: "INV-00234", amount: "35 $", status: "Payé", time: "12:45" },
  { id: "INV-00233", amount: "20 $", status: "Payé", time: "11:20" },
  { id: "INV-00232", amount: "50 $", status: "Partiel", time: "10:48" },
];

export default function DashboardPage() {
  return (
    <main className="dashboard-comic-bg relative min-h-screen w-full px-4 py-6 sm:px-6 lg:px-10">
      <header className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--dash-subtle)]">Bonjour, gérant</p>
          <h1 className="text-2xl font-bold text-[var(--dash-value)]">Dashboard</h1>
        </div>
        <button className="h-11 rounded-xl bg-[linear-gradient(90deg,var(--nick-orange),var(--nick-orange-2))] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(245,124,20,0.28)]">
          Partager
        </button>
      </header>

      <section className="grid grid-cols-2 gap-3 sm:gap-4">
        {cards.map((card) => (
          <article key={card.label} className="dash-panel p-4">
            <p className="text-sm text-[var(--dash-label)]">{card.label}</p>
            <p className="mt-1 text-2xl font-bold text-[var(--dash-value)] sm:text-3xl">{card.value}</p>
            <p className="mt-2 inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
              {card.trend}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-5 grid gap-3 sm:grid-cols-3">
        <Link
          href="/invoices/new"
          className="flex h-12 items-center justify-center rounded-xl bg-[linear-gradient(90deg,var(--nick-orange),var(--nick-orange-2))] text-sm font-semibold text-white"
        >
          ➕ Nouvelle Facture
        </Link>
        <Link
          href="/clients"
          className="dash-panel flex h-12 items-center justify-center text-sm font-semibold text-[var(--dash-value)]"
        >
          👥 Clients
        </Link>
        <Link
          href="/services"
          className="dash-panel flex h-12 items-center justify-center text-sm font-semibold text-[var(--dash-value)]"
        >
          ✂️ Services
        </Link>
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <article className="dash-panel p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[var(--dash-value)]">Factures récentes</h2>
            <Link href="/invoices" className="text-sm font-semibold text-[var(--dash-label)]">
              Voir tout
            </Link>
          </div>
          <div className="space-y-2">
            {recentInvoices.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between rounded-xl border border-[var(--dash-panel-border)] px-3 py-2"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--dash-value)]">{invoice.id}</p>
                  <p className="text-xs text-[var(--dash-subtle)]">{invoice.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-[var(--dash-value)]">{invoice.amount}</p>
                  <p className="text-xs text-[var(--dash-subtle)]">{invoice.status}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="dash-panel p-4">
          <h2 className="mb-3 text-lg font-semibold text-[var(--dash-value)]">Objectif du jour</h2>
          <p className="text-sm text-[var(--dash-subtle)]">Progression vers 300 $</p>
          <div className="mt-3 h-3 rounded-full bg-violet-100">
            <div className="h-3 w-4/5 rounded-full bg-[linear-gradient(90deg,var(--nick-orange),var(--nick-orange-2))]" />
          </div>
          <p className="mt-3 text-sm font-semibold text-[var(--dash-value)]">240 $ / 300 $</p>
        </article>
      </section>
    </main>
  );
}
