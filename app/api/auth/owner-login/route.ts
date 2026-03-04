import { NextResponse } from "next/server";

import { compareSecret, setSessionCookie, signSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const email = String(body.email ?? "").toLowerCase().trim();
    const password = String(body.password ?? "");

    if (!email || !password) {
      return NextResponse.json({ error: "Email et mot de passe requis" }, { status: 400 });
    }

    const user = await User.findOne({ email, role: "owner" });
    if (!user) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
    }

    const isValid = await compareSecret(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
    }

    const token = signSession({
      userId: user._id.toString(),
      salonId: user.salonId.toString(),
      role: "owner",
    });

    await setSessionCookie(token);

    return NextResponse.json({
      ok: true,
      session: {
        role: "owner",
        userId: user._id.toString(),
        salonId: user.salonId.toString(),
        name: user.name,
      },
    });
  } catch {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
