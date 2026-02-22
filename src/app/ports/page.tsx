import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { portRepository } from "@/lib/repositories/port.repository";
import Link from "next/link";

async function getPorts() {
  try {
    return await portRepository.findAll();
  } catch {
    return [];
  }
}

export default async function PortsPage() {
  const ports = await getPorts();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Ports</h1>
        <Link href="/ports/new">
          <Button>Ajouter un Port</Button>
        </Link>
      </div>

      {ports.length === 0 ? (
        <Card>
          <CardContent>
            <p className="text-slate-500 text-center py-8">
              Aucun port trouvé. Créez votre premier port.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ports.map((port) => (
            <Card key={port.id}>
              <CardTitle>{port.nom}</CardTitle>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-slate-600">
                    <span className="font-medium">Ville:</span> {port.ville}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Capacité:</span> {port.capacite}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Statut:</span>{" "}
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        port.statut === "actif"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {port.statut}
                    </span>
                  </p>
                </div>
                <div className="flex gap-2 mt-4">
                  <Link href={`/ports/${port.id}/edit`} className="flex-1">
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
