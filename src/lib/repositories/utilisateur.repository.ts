import { db } from "@/db";
import { utilisateurs, type Utilisateur, type NewUtilisateur } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";

export const utilisateurRepository = {
  async findAll() {
    return db.select().from(utilisateurs).orderBy(desc(utilisateurs.createdAt));
  },

  async findById(id: number) {
    const result = await db.select().from(utilisateurs).where(eq(utilisateurs.id, id));
    return result[0] || null;
  },

  async findByEmail(email: string) {
    const result = await db.select().from(utilisateurs).where(eq(utilisateurs.email, email));
    return result[0] || null;
  },

  async create(data: NewUtilisateur) {
    const result = await db.insert(utilisateurs).values(data).returning();
    return result[0];
  },

  async update(id: number, data: Partial<NewUtilisateur>) {
    const result = await db.update(utilisateurs).set(data).where(eq(utilisateurs.id, id)).returning();
    return result[0];
  },

  async delete(id: number) {
    return db.delete(utilisateurs).where(eq(utilisateurs.id, id));
  },

  async count() {
    const result = await db.select({ count: sql<number>`count(*)` }).from(utilisateurs);
    return result[0].count;
  },
};
