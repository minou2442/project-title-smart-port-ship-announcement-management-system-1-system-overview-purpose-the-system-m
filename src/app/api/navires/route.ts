import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { navireRepository } from "@/lib/repositories/navire.repository";
import type { NewNavire } from "@/db/schema";

export async function GET() {
  try {
    const navires = await navireRepository.findAll();
    return NextResponse.json(navires);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch ships" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const body = await request.json();
    const { nom, typeNavire, tonnage, portId, dateArrivee, dateDepart } = body;

    if (!nom || !typeNavire || !tonnage) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const navireData: NewNavire = {
      nom,
      typeNavire,
      tonnage: parseFloat(tonnage),
      portId: portId || null,
      dateArrivee: dateArrivee ? new Date(dateArrivee) : null,
      dateDepart: dateDepart ? new Date(dateDepart) : null,
      createdAt: new Date(),
    };

    const navire = await navireRepository.create(navireData);
    return NextResponse.json(navire, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create ship" },
      { status: 500 }
    );
  }
}
