import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Client } from "@/models/Client";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();
  const clients = await Client.find({ salonId: session.salonId }).sort({ updatedAt: -1 });
  return NextResponse.json(clients);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();
  const body = await request.json();

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();

  if (!name) {
    return NextResponse.json({ error: "Nom requis" }, { status: 400 });
  }

  const client = await Client.create({
    salonId: session.salonId,
    name,
    phone,
    visitCount: 0,
    totalSpent: 0,
    lastVisit: null,
  });

  return NextResponse.json(client, { status: 201 });
}
