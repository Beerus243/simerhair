"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { href: "/dashboard", label: "Accueil" },
  { href: "/invoices/new", label: "Facture" },
  { href: "/clients", label: "Clients" },
  { href: "/services", label: "Services" },
  { href: "/settings", label: "Réglages" },
];

type Props = {
  children: React.ReactNode;
};

export function AppShell({ children }: Props) {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const hideNav = pathname === "/login";

  if (isLanding) {
    return <>{children}</>;
  }

  return (
    <div className="desktop-stage text-[var(--text)]">
      <div className="app-shell">
        <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur">
          <div className="flex w-full items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <img src="/placeholders/logo-hair.svg" alt="Logo SimHair" className="h-9 w-9" />
              <div>
                <p className="text-sm font-semibold">SimHair</p>
                <p className="text-xs text-[var(--muted)]">Mode démo sans connexion</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </header>

        <div className={hideNav ? "app-content" : "app-content pb-14"}>
          <div className="flex min-h-full flex-col">
            <div className="flex-1">{children}</div>
          </div>
        </div>

        {!hideNav && (
          <nav className="fixed bottom-0 left-0 z-20 w-full border-t border-[var(--border)] bg-[var(--surface)]">
            <ul className="grid grid-cols-5">
              {navItems.map((item) => {
                const active = pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex h-14 items-center justify-center text-xs font-semibold ${
                        active ? "text-[var(--primary)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
