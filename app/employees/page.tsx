const employees = [
  { name: "Marie", rate: "40%" },
  { name: "Patrick", rate: "30%" },
];

export default function EmployeesPage() {
  return (
    <main className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-10">
      <h1 className="mb-4 text-2xl font-bold">Employés</h1>

      <section className="space-y-3">
        {employees.map((employee) => (
          <article
            key={employee.name}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{employee.name}</h2>
              <p className="text-[var(--muted)]">{employee.rate}</p>
            </div>
            <div className="grid gap-2 text-sm">
              <p className="rounded-xl border border-[var(--border)] px-3 py-2">Total ventes mois : 620$</p>
              <p className="rounded-xl border border-[var(--border)] px-3 py-2">Commission totale : 248$</p>
              <p className="rounded-xl border border-[var(--border)] px-3 py-2">Nombre clients : 28</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
