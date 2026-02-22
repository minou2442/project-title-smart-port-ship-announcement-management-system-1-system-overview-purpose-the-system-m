import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import { statisticsService, type DashboardStats } from "@/lib/services/statistics.service";
import { ShipsChart } from "./ShipsChart";
import { AnnouncementsChart } from "./AnnouncementsChart";

async function getStats(): Promise<DashboardStats> {
  try {
    return await statisticsService.getDashboardStats();
  } catch {
    return {
      totalPorts: 0,
      totalNavires: 0,
      totalAnnonces: 0,
      shipsPerPort: [],
      announcementsPerDay: [],
      mostActivePort: null,
    };
  }
}

export default async function DashboardPage() {
  const stats = await getStats();

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">{stats.totalPorts}</p>
              <p className="text-slate-600 mt-2">Total Ports</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent>
            <div className="text-center">
              <p className="text-4xl font-bold text-green-600">{stats.totalNavires}</p>
              <p className="text-slate-600 mt-2">Total Navires</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent>
            <div className="text-center">
              <p className="text-4xl font-bold text-purple-600">{stats.totalAnnonces}</p>
              <p className="text-slate-600 mt-2">Total Annonces</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Most Active Port */}
      {stats.mostActivePort && (
        <Card className="mb-8">
          <CardTitle>Port le Plus Actif</CardTitle>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-semibold text-slate-800">
                  {stats.mostActivePort.nom}
                </p>
                <p className="text-slate-600">
                  {stats.mostActivePort.count} navires
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardTitle>Navires par Port</CardTitle>
          <CardContent>
            <ShipsChart data={stats.shipsPerPort} />
          </CardContent>
        </Card>
        
        <Card>
          <CardTitle>Annonces par Jour (30 derniers jours)</CardTitle>
          <CardContent>
            <AnnouncementsChart data={stats.announcementsPerDay} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
