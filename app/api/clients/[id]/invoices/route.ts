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

  await connectToDatabase();
  const { id } = await params;

  const invoices = await Invoice.find({
    salonId: session.salonId,
    clientId: id,
  }).sort({ createdAt: -1 });

  return NextResponse.json(invoices);
}
