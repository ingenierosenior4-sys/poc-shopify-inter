import db from "../db.server";
import type { Session } from "@prisma/client";

// Tipo para el frontend donde BigInt y Date se representan como string
export type SerializedSession = Omit<Session, "userId" | "expires"> & {
  userId: string | null;
  expires: string | null;
};

export async function listSessions(): Promise<SerializedSession[]> {
    const sessions = await db.session.findMany({
      orderBy: { shop: "asc" },
      take: 50,
    });

    return sessions.map((session) => ({
      ...session,
      userId: session.userId ? session.userId.toString() : null,
      expires: session.expires ? session.expires.toISOString() : null,
    }));
}
