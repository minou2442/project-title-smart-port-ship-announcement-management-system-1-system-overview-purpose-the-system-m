"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Select, TextArea } from "@/components/ui/Button";
import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import Link from "next/link";

interface Navire {
  id: number;
  nom: string;
}

export default function NewAnnoncePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [navires, setNavires] = useState<Navire[]>([]);
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    type: "arrivee",
    navireId: "",
  });

  // Fetch navires on mount
  useState(() => {
    fetch("/api/navires")
      .then((res) => res.json())
      .then((data) => setNavires(data))
      .catch(() => {});
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/annonces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          navireId: formData.navireId ? parseInt(formData.navireId) : null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create announcement");
      }

      router.push("/annonces");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create announcement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/annonces"
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          ← Retour aux annonces
        </Link>
        <h1 className="text-3xl font-bold text-slate-800 mt-2">
          Nouvelle Annonce
        </h1>
      </div>

      <Card>
        <CardTitle>Informations de l&apos;Annonce</CardTitle>
        <CardContent>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Titre"
              value={formData.titre}
              onChange={(e) =>
                setFormData({ ...formData, titre: e.target.value })
              }
              required
              placeholder="Arrivée du navire MSO Normandy"
            />

            <TextArea
              label="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
              placeholder="Description détaillée de l'annonce..."
            />

            <Select
              label="Type d'Annonce"
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              options={[
                { value: "arrivee", label: "Arrivée" },
                { value: "depart", label: "Départ" },
                { value: "retard", label: "Retard" },
                { value: "maintenance", label: "Maintenance" },
              ]}
            />

            <Select
              label="Navire"
              value={formData.navireId}
              onChange={(e) =>
                setFormData({ ...formData, navireId: e.target.value })
              }
              options={[
                { value: "", label: "Sélectionner un navire" },
                ...navires.map((n) => ({ value: n.id.toString(), label: n.nom })),
              ]}
            />

            <div className="flex gap-4 mt-6">
              <Button type="submit" disabled={loading}>
                {loading ? "Création..." : "Créer l'Annonce"}
              </Button>
              <Link href="/annonces">
                <Button type="button" variant="outline">
                  Annuler
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
