export default function Home() {
  const services = [
    {
      name: "Coupe",
      price: "15$",
      delay: "0s",
      icon: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 7L20 17" strokeLinecap="round" />
          <path d="M20 7L4 17" strokeLinecap="round" />
          <circle cx="5" cy="6" r="2" />
          <circle cx="19" cy="6" r="2" />
        </svg>
      ),
    },
    {
      name: "Coloration",
      price: "25$",
      delay: "0.2s",
      icon: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-11Z" />
        </svg>
      ),
    },
    {
      name: "Soin",
      price: "20$",
      delay: "0.4s",
      icon: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3v18" strokeLinecap="round" />
          <path d="M7 8c1.5-1 2.5-1.2 5-1.2S15.5 7 17 8" strokeLinecap="round" />
          <path d="M7 16c1.5 1 2.5 1.2 5 1.2s3.5-.2 5-1.2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "Barbe",
      price: "12$",
      delay: "0.6s",
      icon: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M5 10c0 4 2.5 8 7 8s7-4 7-8" />
          <path d="M8 10a4 4 0 1 1 8 0" />
        </svg>
      ),
    },
  ];

  return (
    <main className="home-page min-h-screen w-screen">
      <nav className="fixed left-0 top-0 z-30 w-full border-b border-amber-100/40 bg-white/55 backdrop-blur-md">
        <div className="flex w-full items-center justify-between px-4 py-4 sm:px-8 lg:px-12">
          <h1 className="text-xl font-bold text-amber-900">Salon Élégance</h1>
          <ul className="flex items-center gap-4 text-sm font-medium text-amber-900 sm:gap-7">
            <li>Accueil</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>
      </nav>

      <section className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col justify-center gap-10 px-4 pb-12 pt-28 sm:px-8 lg:flex-row lg:items-center lg:gap-16 lg:px-12">
        <div className="animate-fade-up flex-1 text-center lg:text-left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">Bienvenue</p>
          <h2 className="font-heading text-4xl font-bold leading-tight text-amber-950 sm:text-5xl lg:text-6xl">
            Révélez votre élégance
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-amber-900/80 sm:text-lg lg:mx-0">
            Des prestations premium, une ambiance chaleureuse et une expérience beauté pensée pour vous.
          </p>
          <button className="mt-7 rounded-full bg-amber-700 px-8 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(180,83,9,0.25)] transition hover:-translate-y-0.5 hover:bg-amber-800 sm:text-base">
            Découvrir
          </button>
        </div>

        <aside className="animate-fade-up animation-delay-200 w-full max-w-md rounded-2xl border border-amber-100 bg-white p-5 shadow-[0_18px_40px_rgba(120,53,15,0.22)] sm:p-6">
          <h3 className="mb-4 text-center text-2xl font-semibold text-amber-950">Connexion</h3>
          <form className="space-y-3">
            <input
              type="email"
              placeholder="Email"
              className="h-12 w-full rounded-xl border border-amber-200 px-4 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
            <input
              type="password"
              placeholder="Mot de passe"
              className="h-12 w-full rounded-xl border border-amber-200 px-4 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
            <button className="h-12 w-full rounded-xl bg-amber-700 text-base font-semibold text-white transition hover:bg-amber-800">
              Connexion
            </button>
          </form>
          <a className="mt-3 block text-center text-sm text-amber-700 hover:underline" href="#">
            Mot de passe oublié ?
          </a>
          <div className="my-4 h-px bg-amber-100" />
          <button className="h-12 w-full rounded-xl bg-amber-100 text-sm font-semibold text-amber-900 transition hover:bg-amber-200">
            Créer un compte
          </button>
        </aside>
      </section>

      <section className="w-full px-4 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-[1200px]">
          <h3 className="mb-6 text-center text-3xl font-semibold text-amber-950 lg:text-left">Nos services</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6">
            {services.map((service) => (
              <article
                key={service.name}
                style={{ animationDelay: service.delay }}
                className="service-card animate-fade-up rounded-2xl border border-amber-100 bg-white p-6 shadow-[0_10px_28px_rgba(120,53,15,0.16)] transition duration-300"
              >
                <div className="service-icon mb-4 inline-flex rounded-xl bg-amber-100 p-3 text-amber-700 transition duration-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-semibold text-amber-950">{service.name}</h4>
                <p className="mt-2 text-base font-medium text-amber-700">À partir de {service.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
