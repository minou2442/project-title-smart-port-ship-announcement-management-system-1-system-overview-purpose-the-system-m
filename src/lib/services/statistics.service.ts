import { portRepository } from "../repositories/port.repository";
import { navireRepository } from "../repositories/navire.repository";
import { annonceRepository } from "../repositories/annonce.repository";
import { db } from "@/db";
import { ports, navires } from "@/db/schema";
import { sql, eq } from "drizzle-orm";

export interface DashboardStats {
  totalPorts: number;
  totalNavires: number;
  totalAnnonces: number;
  shipsPerPort: { portId: number; portName: string; count: number }[];
  announcementsPerDay: { date: string; count: number }[];
  mostActivePort: { id: number; nom: string; count: number } | null;
}

export const statisticsService = {
  async getDashboardStats(): Promise<DashboardStats> {
    const totalPorts = await portRepository.count();
    const totalNavires = await navireRepository.count();
    const totalAnnonces = await annonceRepository.count();

    // Get ships per port with port names
    const shipsPerPortData = await db.select({
      portId: navires.portId,
      portName: ports.nom,
      count: sql<number>`count(*)`,
    })
    .from(navires)
    .leftJoin(ports, eq(navires.portId, ports.id))
    .groupBy(navires.portId, ports.nom);

    const shipsPerPort = shipsPerPortData
      .filter(s => s.portId !== null)
      .map(s => ({
        portId: s.portId!,
        portName: s.portName || "Unknown",
        count: Number(s.count),
      }));

    // Get announcements per day (last 30 days)
    const announcementsPerDay = await annonceRepository.countByDay(30);
    const mappedAnnouncementsPerDay = announcementsPerDay.map(a => ({
      date: a.date,
      count: Number(a.count),
    }));

    // Find most active port
    let mostActivePort: { id: number; nom: string; count: number } | null = null;
    if (shipsPerPort.length > 0) {
      const maxShipPort = shipsPerPort.reduce((max, current) => 
        current.count > max.count ? current : max
      , shipsPerPort[0]);
      
      const port = await portRepository.findById(maxShipPort.portId);
      if (port) {
        mostActivePort = {
          id: port.id,
          nom: port.nom,
          count: maxShipPort.count,
        };
      }
    }

    return {
      totalPorts,
      totalNavires,
      totalAnnonces,
      shipsPerPort,
      announcementsPerDay: mappedAnnouncementsPerDay,
      mostActivePort,
    };
  },
};
