import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

// Ports table
export const ports = sqliteTable("ports", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nom: text("nom").notNull(),
  ville: text("ville").notNull(),
  capacite: integer("capacite").notNull(),
  statut: text("statut", { enum: ["actif", "ferme"] }).notNull().default("actif"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Ships (Navires) table
export const navires = sqliteTable("navires", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nom: text("nom").notNull(),
  typeNavire: text("type_navire").notNull(),
  tonnage: real("tonnage").notNull(),
  dateArrivee: integer("date_arrivee", { mode: "timestamp" }),
  dateDepart: integer("date_depart", { mode: "timestamp" }),
  portId: integer("port_id").references(() => ports.id),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Users table
export const utilisateurs = sqliteTable("utilisateurs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nom: text("nom").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["admin", "agent"] }).notNull().default("agent"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Announcements table
export const annonces = sqliteTable("annonces", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  titre: text("titre").notNull(),
  description: text("description"),
  type: text("type", { enum: ["arrivee", "depart", "retard", "maintenance"] }).notNull(),
  datePublication: integer("date_publication", { mode: "timestamp" }).$defaultFn(() => new Date()),
  navireId: integer("navire_id").references(() => navires.id),
  userId: integer("user_id").references(() => utilisateurs.id),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Audit logs table
export const annonceLogs = sqliteTable("annonce_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  annonceId: integer("annonce_id").references(() => annonces.id),
  action: text("action").notNull(),
  timestamp: integer("timestamp", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Type exports for type safety
export type Port = typeof ports.$inferSelect;
export type NewPort = typeof ports.$inferInsert;
export type Navire = typeof navires.$inferSelect;
export type NewNavire = typeof navires.$inferInsert;
export type Utilisateur = typeof utilisateurs.$inferSelect;
export type NewUtilisateur = typeof utilisateurs.$inferInsert;
export type Annonce = typeof annonces.$inferSelect;
export type NewAnnonce = typeof annonces.$inferInsert;
export type AnnonceLog = typeof annonceLogs.$inferSelect;
export type NewAnnonceLog = typeof annonceLogs.$inferInsert;
