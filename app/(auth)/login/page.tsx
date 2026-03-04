import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full bg-[linear-gradient(180deg,var(--violet-700)_0%,var(--violet-600)_100%)] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] w-full max-w-5xl items-center gap-8 lg:grid-cols-[1.1fr_430px]">
        <section className="text-center text-white lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/80">SIMHAIR</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">Connexion rapide</h1>
          <p className="mt-3 text-base text-white/85 sm:text-lg">
            Gérez votre salon en quelques secondes avec une interface claire et moderne.
          </p>
        </section>

        <section className="rounded-xl border border-[#d9dce3] bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.28)] sm:p-6">
          <h2 className="mb-4 text-center text-2xl font-bold text-[var(--text-dark)]">Connexion</h2>

          <form className="space-y-3">
            <input
              type="email"
              placeholder="Adresse e-mail"
              className="h-12 w-full rounded-lg border border-[#ccd0d5] bg-white px-4 text-base text-[var(--text-dark)] outline-none transition focus:border-[var(--nick-orange)] focus:ring-2 focus:ring-orange-100"
            />
            <input
              type="password"
              placeholder="Mot de passe"
              className="h-12 w-full rounded-lg border border-[#ccd0d5] bg-white px-4 text-base text-[var(--text-dark)] outline-none transition focus:border-[var(--nick-orange)] focus:ring-2 focus:ring-orange-100"
            />

            <Link
              href="/dashboard"
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[linear-gradient(90deg,var(--nick-orange),var(--nick-orange-2))] text-base font-semibold text-white"
            >
              Connexion
            </Link>
          </form>

          <a className="mt-3 block text-center text-sm font-medium text-[var(--violet-700)] hover:underline" href="#">
            Mot de passe oublié ?
          </a>

          <div className="my-4 h-px bg-[#dadde1]" />

          <button className="h-12 w-full rounded-lg bg-[#e7f3ff] text-sm font-semibold text-[var(--text-dark)] transition hover:bg-[#dbeafe]">
            Créer un compte
          </button>

          <Link
            href="/dashboard"
            className="mt-3 flex h-11 w-full items-center justify-center rounded-lg border border-[var(--border)] text-sm font-semibold text-[var(--text-dark)]"
          >
            Continuer sans connexion (Démo)
          </Link>
        </section>
      </div>
    </main>
  );
}
