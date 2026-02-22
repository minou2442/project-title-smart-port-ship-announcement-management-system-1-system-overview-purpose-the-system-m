import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { annonceRepository } from "@/lib/repositories/annonce.repository";
import type { NewAnnonce } from "@/db/schema";

export async function GET() {
  try {
    const annonces = await annonceRepository.findAll();
    return NextResponse.json(annonces);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch announcements" },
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
    const { titre, description, type, navireId } = body;

    if (!titre || !type) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const annonceData: NewAnnonce = {
      titre,
      description: description || null,
      type,
      datePublication: new Date(),
      navireId: navireId || null,
      userId: session.id,
      createdAt: new Date(),
    };

    const annonce = await annonceRepository.create(annonceData);
    return NextResponse.json(annonce, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create announcement" },
      { status: 500 }
    );
  }
}
