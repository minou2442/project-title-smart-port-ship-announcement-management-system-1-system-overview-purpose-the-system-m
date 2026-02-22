import { db } from "@/db";
import { annonces, annonceLogs, type Annonce, type NewAnnonce, type NewAnnonceLog } from "@/db/schema";
import { eq, desc, sql, and, gte, lte } from "drizzle-orm";

export const annonceRepository = {
  async findAll() {
    return db.select().from(annonces).orderBy(desc(annonces.datePublication));
  },

  async findById(id: number) {
    const result = await db.select().from(annonces).where(eq(annonces.id, id));
    return result[0] || null;
  },

  async findByNavireId(navireId: number) {
    return db.select().from(annonces).where(eq(annonces.navireId, navireId));
  },

  async findByType(type: "arrivee" | "depart" | "retard" | "maintenance") {
    return db.select().from(annonces).where(eq(annonces.type, type));
  },

  async findByDateRange(startDate: Date, endDate: Date) {
    return db.select().from(annonces).where(
      and(
        gte(annonces.datePublication, startDate),
        lte(annonces.datePublication, endDate)
      )
    );
  },

  async create(data: NewAnnonce) {
    const result = await db.insert(annonces).values(data).returning();
    const annonce = result[0];
    
    // Create audit log
    if (annonce) {
      await this.logAction(annonce.id, "create");
    }
    
    return annonce;
  },

  async update(id: number, data: Partial<NewAnnonce>) {
    const result = await db.update(annonces).set(data).where(eq(annonces.id, id)).returning();
    const annonce = result[0];
    
    // Create audit log
    if (annonce) {
      await this.logAction(id, "update");
    }
    
    return annonce;
  },

  async delete(id: number) {
    // Create audit log before deletion
    await this.logAction(id, "delete");
    
    return db.delete(annonces).where(eq(annonces.id, id));
  },

  async count() {
    const result = await db.select({ count: sql<number>`count(*)` }).from(annonces);
    return result[0].count;
  },

  async countByType(type: "arrivee" | "depart" | "retard" | "maintenance") {
    const result = await db.select({ count: sql<number>`count(*)` }).from(annonces).where(eq(annonces.type, type));
    return result[0].count;
  },

  async countByDay(days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    const result = await db.select({
      date: sql<string>`date(${annonces.datePublication})`,
      count: sql<number>`count(*)`,
    })
    .from(annonces)
    .where(gte(annonces.datePublication, startDate))
    .groupBy(sql`date(${annonces.datePublication})`);
    
    return result;
  },

  async logAction(annonceId: number, action: string) {
    const logData: NewAnnonceLog = {
      annonceId,
      action,
      timestamp: new Date(),
    };
    return db.insert(annonceLogs).values(logData);
  },

  async getLogs(annonceId: number) {
    return db.select().from(annonceLogs).where(eq(annonceLogs.annonceId, annonceId)).orderBy(desc(annonceLogs.timestamp));
  },
};
