import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Service } from "@/models/Service";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();
  const services = await Service.find({ salonId: session.salonId }).sort({ name: 1 });
  return NextResponse.json(services);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();
  const body = await request.json();

  const name = String(body.name ?? "").trim();
  const price = Number(body.price ?? 0);
  const commissionPercentage = Number(body.commissionPercentage ?? 0);
  const duration = Number(body.duration ?? 0);

  if (!name || price < 0 || duration <= 0) {
    return NextResponse.json({ error: "Données service invalides" }, { status: 400 });
  }

  const service = await Service.create({
    salonId: session.salonId,
    name,
    price,
    commissionPercentage,
    duration,
  });

  return NextResponse.json(service, { status: 201 });
}
