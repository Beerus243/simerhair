export type InvoiceServiceLine = {
  name: string;
  price: number;
  quantity: number;
  commissionPercentage: number;
};

export function calculateTotals(services: InvoiceServiceLine[]) {
  const total = services.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const commission = services.reduce(
    (acc, item) =>
      acc + (item.price * item.quantity * item.commissionPercentage) / 100,
    0,
  );

  return { total, commission };
}
