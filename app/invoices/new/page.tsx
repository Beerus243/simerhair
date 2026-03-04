"use client";

import { useState } from "react";

const serviceButtons = [
  "Tresse",
  "Brushing",
  "Manucure",
  "Pédicure",
  "Coloration",
  "Coupe",
];

export default function NewInvoicePage() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [showToast, setShowToast] = useState(false);

  function handleValidate() {
    setShowConfirm(true);
  }

  function confirmPayment() {
    setShowConfirm(false);
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 4000);
  }

  return (
    <>
      <main className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-10">
        <h1 className="mb-4 text-2xl font-bold">Nouvelle Facture</h1>

      <section className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <h2 className="mb-3 text-base font-semibold">Étape 1</h2>
        <div className="space-y-3">
          <select className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 text-base">
            <option>Choisir employé</option>
          </select>
          <select className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 text-base">
            <option>Choisir client</option>
          </select>
          <button className="h-12 w-full rounded-xl border border-[var(--border)] text-base font-semibold">
            + Créer client rapide
          </button>
        </div>
      </section>

      <section className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <h2 className="mb-3 text-base font-semibold">Étape 2</h2>
        <div className="grid grid-cols-2 gap-2">
          {serviceButtons.map((name) => (
            <button
              key={name}
              className="h-12 rounded-xl border border-[var(--border)] text-sm font-semibold"
            >
              {name}
            </button>
          ))}
        </div>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex items-center justify-between rounded-xl border border-[var(--border)] px-3 py-2">
            <span>Tresse x1</span>
            <span>20$</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[var(--border)] px-3 py-2">
            <span>Manucure x1</span>
            <span>15$</span>
          </div>
        </div>
      </section>

      <section className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="text-sm text-[var(--muted)]">TOTAL</p>
        <p className="text-3xl font-bold">35$</p>
        <p className="mt-2 text-sm text-[var(--muted)]">Commission employé : 14$</p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button className="h-12 rounded-xl bg-[var(--primary)] text-base font-semibold text-white">
            Cash
          </button>
          <button className="h-12 rounded-xl border border-[var(--border)] text-base font-semibold">
            Mobile Money
          </button>
        </div>
      </section>

        <button
          onClick={handleValidate}
          className="h-14 w-full rounded-xl bg-[var(--success)] text-lg font-semibold text-white"
        >
          ✅ Valider facture
        </button>
      </main>

      {showConfirm && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/40 px-4 pb-6">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <h2 className="text-lg font-semibold">Confirmer paiement</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">Facture INV-00023 — total 35$</p>

            <div className="mt-4 grid gap-2">
              <button
                onClick={confirmPayment}
                className="h-12 rounded-xl bg-[var(--primary)] font-semibold text-white"
              >
                Confirmer
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="h-12 rounded-xl border border-[var(--border)] font-semibold"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="fixed bottom-20 left-1/2 z-40 w-[calc(100%-32px)] max-w-[360px] -translate-x-1/2 rounded-xl bg-[var(--surface)] p-3 shadow-[var(--shadow)]">
          <p className="text-sm font-semibold text-[var(--success)]">Paiement validé</p>
          <button className="mt-2 h-10 w-full rounded-lg border border-[var(--border)] text-sm font-semibold">
            Partager sur WhatsApp
          </button>
        </div>
      )}
    </>
  );
}
