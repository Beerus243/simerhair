import type { SessionPayload } from "@/lib/auth";

export function assertSession(session: SessionPayload | null): asserts session is SessionPayload {
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
}

export function assertOwner(session: SessionPayload | null): asserts session is SessionPayload {
  assertSession(session);

  if (session.role !== "owner") {
    throw new Error("FORBIDDEN");
  }
}

export function assertSameSalon(session: SessionPayload, salonId: string) {
  if (session.salonId !== salonId) {
    throw new Error("FORBIDDEN");
  }
}
