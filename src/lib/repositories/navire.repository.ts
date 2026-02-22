import { db } from "@/db";
import { navires, type Navire, type NewNavire } from "@/db/schema";
import { eq, desc, sql, and } from "drizzle-orm";

export const navireRepository = {
  async findAll() {
    return db.select().from(navires).orderBy(desc(navires.createdAt));
  },

  async findById(id: number) {
    const result = await db.select().from(navires).where(eq(navires.id, id));
    return result[0] || null;
  },

  async findByPortId(portId: number) {
    return db.select().from(navires).where(eq(navires.portId, portId));
  },

  async create(data: NewNavire) {
    const result = await db.insert(navires).values(data).returning();
    return result[0];
  },

  async update(id: number, data: Partial<NewNavire>) {
    const result = await db.update(navires).set(data).where(eq(navires.id, id)).returning();
    return result[0];
  },

  async delete(id: number) {
    return db.delete(navires).where(eq(navires.id, id));
  },

  async count() {
    const result = await db.select({ count: sql<number>`count(*)` }).from(navires);
    return result[0].count;
  },

  async countByPort(portId: number) {
    const result = await db.select({ count: sql<number>`count(*)` }).from(navires).where(eq(navires.portId, portId));
    return result[0].count;
  },

  async getShipsPerPort() {
    const result = await db.select({
      portId: navires.portId,
      count: sql<number>`count(*)`,
    })
    .from(navires)
    .groupBy(navires.portId);
    return result;
  },
};
