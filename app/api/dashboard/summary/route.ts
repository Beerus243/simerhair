import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Invoice } from "@/models/Invoice";

function startOfDay(date: Date) {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value;
}

function startOfWeek(date: Date) {
  const value = startOfDay(date);
  const day = value.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  value.setDate(value.getDate() + diff);
  return value;
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

async function sumRevenue(salonId: string, from: Date) {
  const result = await Invoice.aggregate([
    { $match: { salonId, createdAt: { $gte: from } } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } },
  ]);

  return result[0]?.total ?? 0;
}

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  await connectToDatabase();

  const now = new Date();
  const today = startOfDay(now);

  const [todayRevenue, weekRevenue, monthRevenue, clientsToday] = await Promise.all([
    sumRevenue(session.salonId, today),
    sumRevenue(session.salonId, startOfWeek(now)),
    sumRevenue(session.salonId, startOfMonth(now)),
    Invoice.distinct("clientId", { salonId: session.salonId, createdAt: { $gte: today } }),
  ]);

  return NextResponse.json({
    todayRevenue,
    weekRevenue,
    monthRevenue,
    clientsToday: clientsToday.length,
  });
}
