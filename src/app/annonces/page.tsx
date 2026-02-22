import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { annonceRepository } from "@/lib/repositories/annonce.repository";
import { navireRepository } from "@/lib/repositories/navire.repository";
import Link from "next/link";

async function getAnnonces() {
  try {
    return await annonceRepository.findAll();
  } catch {
    return [];
  }
}

async function getNavires() {
  try {
    return await navireRepository.findAll();
  } catch {
    return [];
  }
}

const typeLabels: Record<string, string> = {
  arrivee: "Arrivée",
  depart: "Départ",
  retard: "Retard",
  maintenance: "Maintenance",
};

const typeColors: Record<string, string> = {
  arrivee: "bg-green-100 text-green-800",
  depart: "bg-blue-100 text-blue-800",
  retard: "bg-yellow-100 text-yellow-800",
  maintenance: "bg-purple-100 text-purple-800",
};

export default async function AnnoncesPage() {
  const annonces = await getAnnonces();
  const navires = await getNavires();
  
  const navireMap = new Map(navires.map(n => [n.id, n.nom]));

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Annonces</h1>
        <Link href="/annonces/new">
          <Button>Nouvelle Annonce</Button>
        </Link>
      </div>

      {annonces.length === 0 ? (
        <Card>
          <CardContent>
            <p className="text-slate-500 text-center py-8">
              Aucune annonce trouvée. Créez votre première annonce.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {annonces.map((annonce) => (
            <Card key={annonce.id}>
              <CardTitle>{annonce.titre}</CardTitle>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-slate-600">
                    <span className="font-medium">Type:</span>{" "}
                    <span className={`px-2 py-1 rounded text-xs ${typeColors[annonce.type]}`}>
                      {typeLabels[annonce.type] || annonce.type}
                    </span>
                  </p>
                  {annonce.description && (
                    <p className="text-slate-600">{annonce.description}</p>
                  )}
                  <p className="text-slate-600">
                    <span className="font-medium">Navire:</span>{" "}
                    {annonce.navireId ? navireMap.get(annonce.navireId) || "Inconnu" : "Non assigné"}
                  </p>
                  <p className="text-slate-500 text-sm">
                    Publiée le: {annonce.datePublication ? new Date(annonce.datePublication).toLocaleDateString("fr-FR") : "N/A"}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
