"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Select } from "@/components/ui/Button";
import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import Link from "next/link";

export default function NewPortPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    nom: "",
    ville: "",
    capacite: "",
    statut: "actif",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/ports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          capacite: parseInt(formData.capacite),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create port");
      }

      router.push("/ports");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create port");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/ports"
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          ← Retour aux ports
        </Link>
        <h1 className="text-3xl font-bold text-slate-800 mt-2">
          Nouveau Port
        </h1>
      </div>

      <Card>
        <CardTitle>Informations du Port</CardTitle>
        <CardContent>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Nom du Port"
              value={formData.nom}
              onChange={(e) =>
                setFormData({ ...formData, nom: e.target.value })
              }
              required
              placeholder="Port de Marseille"
            />

            <Input
              label="Ville"
              value={formData.ville}
              onChange={(e) =>
                setFormData({ ...formData, ville: e.target.value })
              }
              required
              placeholder="Marseille"
            />

            <Input
              label="Capacité"
              type="number"
              value={formData.capacite}
              onChange={(e) =>
                setFormData({ ...formData, capacite: e.target.value })
              }
              required
              placeholder="1000"
            />

            <Select
              label="Statut"
              value={formData.statut}
              onChange={(e) =>
                setFormData({ ...formData, statut: e.target.value })
              }
              options={[
                { value: "actif", label: "Actif" },
                { value: "ferme", label: "Fermé" },
              ]}
            />

            <div className="flex gap-4 mt-6">
              <Button type="submit" disabled={loading}>
                {loading ? "Création..." : "Créer le Port"}
              </Button>
              <Link href="/ports">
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
