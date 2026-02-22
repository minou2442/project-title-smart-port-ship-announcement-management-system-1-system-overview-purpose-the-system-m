"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Select } from "@/components/ui/Button";
import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import Link from "next/link";

interface Port {
  id: number;
  nom: string;
}

export default function NewNavirePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ports, setPorts] = useState<Port[]>([]);
  const [formData, setFormData] = useState({
    nom: "",
    typeNavire: "",
    tonnage: "",
    portId: "",
    dateArrivee: "",
    dateDepart: "",
  });

  // Fetch ports on mount
  useState(() => {
    fetch("/api/ports")
      .then((res) => res.json())
      .then((data) => setPorts(data))
      .catch(() => {});
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/navires", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          tonnage: parseFloat(formData.tonnage),
          portId: formData.portId ? parseInt(formData.portId) : null,
          dateArrivee: formData.dateArrivee ? new Date(formData.dateArrivee) : null,
          dateDepart: formData.dateDepart ? new Date(formData.dateDepart) : null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create ship");
      }

      router.push("/navires");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create ship");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/navires"
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          ← Retour aux navires
        </Link>
        <h1 className="text-3xl font-bold text-slate-800 mt-2">
          Nouveau Navire
        </h1>
      </div>

      <Card>
        <CardTitle>Informations du Navire</CardTitle>
        <CardContent>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Nom du Navire"
              value={formData.nom}
              onChange={(e) =>
                setFormData({ ...formData, nom: e.target.value })
              }
              required
              placeholder="MSF Normandy"
            />

            <Select
              label="Type de Navire"
              value={formData.typeNavire}
              onChange={(e) =>
                setFormData({ ...formData, typeNavire: e.target.value })
              }
              required
              options={[
                { value: "cargo", label: "Cargo" },
                { value: "paquebot", label: "Paquebot" },
                { value: "petrolier", label: "Pétrolier" },
                { value: "vrakeur", label: "Vraquier" },
                { value: "porte-conteneurs", label: "Porte-conteneurs" },
                { value: "autre", label: "Autre" },
              ]}
            />

            <Input
              label="Tonnage"
              type="number"
              step="0.01"
              value={formData.tonnage}
              onChange={(e) =>
                setFormData({ ...formData, tonnage: e.target.value })
              }
              required
              placeholder="50000"
            />

            <Select
              label="Port"
              value={formData.portId}
              onChange={(e) =>
                setFormData({ ...formData, portId: e.target.value })
              }
              options={[
                { value: "", label: "Sélectionner un port" },
                ...ports.map((p) => ({ value: p.id.toString(), label: p.nom })),
              ]}
            />

            <Input
              label="Date d'Arrivée"
              type="date"
              value={formData.dateArrivee}
              onChange={(e) =>
                setFormData({ ...formData, dateArrivee: e.target.value })
              }
            />

            <Input
              label="Date de Départ"
              type="date"
              value={formData.dateDepart}
              onChange={(e) =>
                setFormData({ ...formData, dateDepart: e.target.value })
              }
            />

            <div className="flex gap-4 mt-6">
              <Button type="submit" disabled={loading}>
                {loading ? "Création..." : "Créer le Navire"}
              </Button>
              <Link href="/navires">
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
