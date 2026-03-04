import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { assertOwner } from "@/lib/permissions";
import { Salon } from "@/models/Salon";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();
  const salon = await Salon.findById(session.salonId);

  if (!salon) {
    return NextResponse.json({ error: "Salon introuvable" }, { status: 404 });
  }

  return NextResponse.json(salon);
}

export async function PATCH(request: Request) {
  const session = await getSession();

  try {
    assertOwner(session);
  } catch {
    return NextResponse.json({ error: "Accès interdit" }, { status: 403 });
  }

  await connectToDatabase();
  const body = await request.json();

  const salon = await Salon.findByIdAndUpdate(
    session.salonId,
    {
      $set: {
        name: body.name,
        phone: body.phone,
        address: body.address,
        logo: body.logo,
        currency: body.currency,
        invoicePrefix: body.invoicePrefix,
      },
    },
    { new: true },
  );

  if (!salon) {
    return NextResponse.json({ error: "Salon introuvable" }, { status: 404 });
  }

  return NextResponse.json(salon);
}
