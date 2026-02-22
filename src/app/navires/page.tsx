import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { navireRepository } from "@/lib/repositories/navire.repository";
import { portRepository } from "@/lib/repositories/port.repository";
import Link from "next/link";

async function getNavires() {
  try {
    return await navireRepository.findAll();
  } catch {
    return [];
  }
}

async function getPorts() {
  try {
    return await portRepository.findAll();
  } catch {
    return [];
  }
}

export default async function NaviresPage() {
  const navires = await getNavires();
  const ports = await getPorts();
  
  const portMap = new Map(ports.map(p => [p.id, p.nom]));

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Navires</h1>
        <Link href="/navires/new">
          <Button>Ajouter un Navire</Button>
        </Link>
      </div>

      {navires.length === 0 ? (
        <Card>
          <CardContent>
            <p className="text-slate-500 text-center py-8">
              Aucun navire trouvé. Créez votre premier navire.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {navires.map((navire) => (
            <Card key={navire.id}>
              <CardTitle>{navire.nom}</CardTitle>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-slate-600">
                    <span className="font-medium">Type:</span> {navire.typeNavire}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Tonnage:</span> {navire.tonnage} T
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Port:</span>{" "}
                    {navire.portId ? portMap.get(navire.portId) || "Inconnu" : "Non assigné"}
                  </p>
                  {navire.dateArrivee && (
                    <p className="text-slate-600">
                      <span className="font-medium">Arrivée:</span>{" "}
                      {new Date(navire.dateArrivee).toLocaleDateString("fr-FR")}
                    </p>
                  )}
                  {navire.dateDepart && (
                    <p className="text-slate-600">
                      <span className="font-medium">Départ:</span>{" "}
                      {new Date(navire.dateDepart).toLocaleDateString("fr-FR")}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 mt-4">
                  <Link href={`/navires/${navire.id}/edit`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      Modifier
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
