import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Invoice } from "@/models/Invoice";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { id } = await params;
  await connectToDatabase();

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const invoices = await Invoice.find({
    salonId: session.salonId,
    employeeId: id,
    createdAt: { $gte: monthStart },
  });

  const totalSales = invoices.reduce((acc, invoice) => acc + invoice.totalAmount, 0);
  const totalCommission = invoices.reduce((acc, invoice) => acc + invoice.commissionAmount, 0);
  const uniqueClients = new Set(invoices.map((invoice) => invoice.clientId.toString()));

  return NextResponse.json({
    totalSales,
    totalCommission,
    clientsCount: uniqueClients.size,
  });
}
