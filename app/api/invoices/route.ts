import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";
import { calculateTotals, type InvoiceServiceLine } from "@/lib/calculations";
import { connectToDatabase } from "@/lib/mongodb";
import { Client } from "@/models/Client";
import { Employee } from "@/models/Employee";
import { Invoice } from "@/models/Invoice";
import { Salon } from "@/models/Salon";

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  const filter: {
    salonId: string;
    createdAt?: { $gte?: Date; $lte?: Date };
  } = {
    salonId: session.salonId,
  };

  if (from || to) {
    filter.createdAt = {};
    if (from) {
      filter.createdAt.$gte = new Date(from);
    }
    if (to) {
      filter.createdAt.$lte = new Date(to);
    }
  }

  const invoices = await Invoice.find(filter).sort({ createdAt: -1 });
  return NextResponse.json(invoices);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();
  const body = await request.json();

  const clientId = String(body.clientId ?? "");
  const employeeId = String(body.employeeId ?? "");
  const services = Array.isArray(body.services) ? (body.services as InvoiceServiceLine[]) : [];
  const paymentMethod = String(body.paymentMethod ?? "cash");
  const paidAmount = Number(body.paidAmount ?? 0);

  if (!clientId || !employeeId || services.length === 0) {
    return NextResponse.json({ error: "Facture incomplète" }, { status: 400 });
  }

  const [client, employee] = await Promise.all([
    Client.findOne({ _id: clientId, salonId: session.salonId }),
    Employee.findOne({ _id: employeeId, salonId: session.salonId, active: true }),
  ]);

  if (!client || !employee) {
    return NextResponse.json({ error: "Client ou employé invalide" }, { status: 400 });
  }

  const { total, commission } = calculateTotals(services);
  const status = paidAmount >= total ? "paid" : paidAmount > 0 ? "partial" : "unpaid";

  const salon = await Salon.findByIdAndUpdate(
    session.salonId,
    { $inc: { invoiceCounter: 1 } },
    { new: true },
  );

  if (!salon) {
    return NextResponse.json({ error: "Salon introuvable" }, { status: 404 });
  }

  const invoiceNumber = `${salon.invoicePrefix}-${String(salon.invoiceCounter).padStart(5, "0")}`;

  const invoice = await Invoice.create({
    salonId: session.salonId,
    invoiceNumber,
    clientId,
    employeeId,
    services,
    totalAmount: total,
    commissionAmount: commission,
    paidAmount,
    paymentMethod,
    status,
  });

  await Client.updateOne(
    { _id: client._id, salonId: session.salonId },
    {
      $inc: { visitCount: 1, totalSpent: total },
      $set: { lastVisit: new Date() },
    },
  );

  return NextResponse.json(invoice, { status: 201 });
}
