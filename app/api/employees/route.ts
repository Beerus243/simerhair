import { NextResponse } from "next/server";

import { getSession, hashSecret } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { assertOwner } from "@/lib/permissions";
import { Employee } from "@/models/Employee";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();
  const employees = await Employee.find({ salonId: session.salonId }).sort({ name: 1 });
  return NextResponse.json(employees);
}

export async function POST(request: Request) {
  const session = await getSession();

  try {
    assertOwner(session);
  } catch {
    return NextResponse.json({ error: "Accès interdit" }, { status: 403 });
  }

  await connectToDatabase();

  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const pin = String(body.pin ?? "").trim();
  const commissionRate = Number(body.commissionRate ?? 0);

  if (!name || !pin) {
    return NextResponse.json({ error: "Nom et PIN requis" }, { status: 400 });
  }

  const employee = await Employee.create({
    salonId: session.salonId,
    name,
    pin: await hashSecret(pin),
    commissionRate,
    active: true,
  });

  return NextResponse.json(employee, { status: 201 });
}
