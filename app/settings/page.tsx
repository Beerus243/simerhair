import { AnimationToggle } from "@/components/AnimationToggle";

export default function SettingsPage() {
  return (
    <main className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-10">
      <h1 className="mb-4 text-2xl font-bold">Paramètres</h1>

      <section className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <h2 className="mb-2 text-base font-semibold">Performance & Accessibilité</h2>
        <p className="mb-3 text-sm text-[var(--muted)]">Réduire la charge CPU sur téléphones faibles.</p>
        <AnimationToggle />
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <form className="space-y-3">
          <input
            placeholder="Logo salon (URL)"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4"
          />
          <input
            placeholder="Adresse"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4"
          />
          <input
            placeholder="Numéro téléphone"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4"
          />

          <select className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4">
            <option value="USD">Devise ($)</option>
            <option value="CDF">Devise (CDF)</option>
          </select>

          <input
            placeholder="Préfixe facture (ex: INV)"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4"
          />

          <button className="h-12 w-full rounded-xl bg-[var(--primary)] text-base font-semibold text-white">
            Enregistrer paramètres
          </button>
        </form>
      </section>
    </main>
  );
}
