import { db } from "@/db";
import { ports, navires, utilisateurs, annonces } from "@/db/schema";
import bcrypt from "bcryptjs";

export async function seedDatabase() {
  console.log("Seeding database...");
  
  // Check if admin already exists
  const existingAdmin = await db.select().from(utilisateurs).where(
    // @ts-ignore
    (utilisateurs: any) => (utilisateurs as any).email === "admin@port.fr"
  );
  
  if (existingAdmin.length > 0) {
    console.log("Database already seeded");
    return;
  }

  // Create admin user
  const passwordHash = await bcrypt.hash("admin123", 10);
  const adminResult = await db.insert(utilisateurs).values({
    nom: "Admin",
    email: "admin@port.fr",
    passwordHash,
    role: "admin",
    createdAt: new Date(),
  });
  
  // Create agent user
  const agentPasswordHash = await bcrypt.hash("agent123", 10);
  await db.insert(utilisateurs).values({
    nom: "Agent",
    email: "agent@port.fr",
    passwordHash: agentPasswordHash,
    role: "agent",
    createdAt: new Date(),
  });

  // Create sample ports
  const port1 = await db.insert(ports).values({
    nom: "Port de Marseille",
    ville: "Marseille",
    capacite: 5000,
    statut: "actif",
    createdAt: new Date(),
  });
  
  const port2 = await db.insert(ports).values({
    nom: "Port de Rotterdam",
    ville: "Rotterdam",
    capacite: 10000,
    statut: "actif",
    createdAt: new Date(),
  });
  
  const port3 = await db.insert(ports).values({
    nom: "Port d'Anvers",
    ville: "Anvers",
    capacite: 8000,
    statut: "actif",
    createdAt: new Date(),
  });

  // Create sample ships
  const ship1 = await db.insert(navires).values({
    nom: "MSC Oscar",
    typeNavire: "porte-conteneurs",
    tonnage: 187000,
    portId: 1,
    dateArrivee: new Date("2024-01-15"),
    dateDepart: new Date("2024-01-20"),
    createdAt: new Date(),
  });
  
  const ship2 = await db.insert(navires).values({
    nom: "MSF Normandy",
    typeNavire: "paquebot",
    tonnage: 90000,
    portId: 1,
    dateArrivee: new Date("2024-02-01"),
    dateDepart: new Date("2024-02-05"),
    createdAt: new Date(),
  });
  
  const ship3 = await db.insert(navires).values({
    nom: "Eagle",
    typeNavire: "cargo",
    tonnage: 45000,
    portId: 2,
    dateArrivee: new Date("2024-01-10"),
    dateDepart: new Date("2024-01-15"),
    createdAt: new Date(),
  });

  // Create sample announcements
  await db.insert(annonces).values({
    titre: "Arrivée du MSC Oscar",
    description: "Le plus grand porte-conteneurs au monde arrive au port de Marseille",
    type: "arrivee",
    datePublication: new Date(),
    navireId: 1,
    userId: 1,
    createdAt: new Date(),
  });
  
  await db.insert(annonces).values({
    titre: "Départ prévue du MSF Normandy",
    description: "Le paquebot MSF Normandy partira selon le planning prévu",
    type: "depart",
    datePublication: new Date(),
    navireId: 2,
    userId: 1,
    createdAt: new Date(),
  });

  await db.insert(annonces).values({
    titre: "Maintenance prévu pour le terminal 1",
    description: "Le terminal 1 sera fermé pour maintenance pendant 3 jours",
    type: "maintenance",
    datePublication: new Date(),
    userId: 1,
    createdAt: new Date(),
  });

  console.log("Database seeded successfully!");
}
