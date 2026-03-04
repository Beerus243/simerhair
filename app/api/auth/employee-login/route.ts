import { NextResponse } from "next/server";

import { compareSecret, setSessionCookie, signSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Employee } from "@/models/Employee";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const pin = String(body.pin ?? "").trim();
    const salonId = String(body.salonId ?? "").trim();

    if (!pin) {
      return NextResponse.json({ error: "PIN requis" }, { status: 400 });
    }

    const employeeFilter = salonId ? { salonId, active: true } : { active: true };
    const employees = await Employee.find(employeeFilter);
    let employee = null;

    for (const candidate of employees) {
      const isValidPin = await compareSecret(pin, candidate.pin);
      if (isValidPin) {
        employee = candidate;
        break;
      }
    }

    if (!employee) {
      return NextResponse.json({ error: "PIN invalide" }, { status: 401 });
    }

    const token = signSession({
      role: "employee",
      userId: employee._id.toString(),
      employeeId: employee._id.toString(),
      salonId: employee.salonId.toString(),
    });

    await setSessionCookie(token);

    return NextResponse.json({
      ok: true,
      session: {
        role: "employee",
        employeeId: employee._id.toString(),
        salonId: employee.salonId.toString(),
        name: employee.name,
      },
    });
  } catch {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
