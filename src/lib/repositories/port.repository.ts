import { db } from "@/db";
import { ports, navires, type Port, type NewPort } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";

export const portRepository = {
  async findAll() {
    return db.select().from(ports).orderBy(desc(ports.createdAt));
  },

  async findById(id: number) {
    const result = await db.select().from(ports).where(eq(ports.id, id));
    return result[0] || null;
  },

  async findByStatus(statut: "actif" | "ferme") {
    return db.select().from(ports).where(eq(ports.statut, statut));
  },

  async create(data: NewPort) {
    const result = await db.insert(ports).values(data).returning();
    return result[0];
  },

  async update(id: number, data: Partial<NewPort>) {
    const result = await db.update(ports).set(data).where(eq(ports.id, id)).returning();
    return result[0];
  },

  async delete(id: number) {
    return db.delete(ports).where(eq(ports.id, id));
  },

  async count() {
    const result = await db.select({ count: sql<number>`count(*)` }).from(ports);
    return result[0].count;
  },

  async hasShips(portId: number) {
    const result = await db.select({ count: sql<number>`count(*)` })
      .from(navires)
      .where(eq(navires.portId, portId));
    return (result[0]?.count || 0) > 0;
  },
};
