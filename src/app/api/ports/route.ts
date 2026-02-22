import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { portRepository } from "@/lib/repositories/port.repository";
import type { NewPort } from "@/db/schema";

export async function GET() {
  try {
    const ports = await portRepository.findAll();
    return NextResponse.json(ports);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch ports" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    
    const body = await request.json();
    const { nom, ville, capacite, statut } = body;

    if (!nom || !ville || !capacite) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const portData: NewPort = {
      nom,
      ville,
      capacite: parseInt(capacite),
      statut: statut || "actif",
      createdAt: new Date(),
    };

    const port = await portRepository.create(portData);
    return NextResponse.json(port, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (error instanceof Error && error.message === "Forbidden: Admin access required") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }
    return NextResponse.json(
      { error: "Failed to create port" },
      { status: 500 }
    );
  }
}
