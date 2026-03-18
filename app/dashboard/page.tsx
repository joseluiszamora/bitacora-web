import {
  Route,
  Truck,
  Users,
  Wallet,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    blue: "bg-[#0A3D62]/10 text-[#0A3D62] dark:bg-[#1E5A9E]/20 dark:text-[#5B9BD5]",
    gold: "bg-[#D4AF37]/10 text-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#EFBF04]",
    green:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
    gray: "bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400",
  };

  return (
    <div className="rounded-[15px] border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#1E293B]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#475569] dark:text-gray-400">
            {title}
          </p>
          <p className="mt-1 text-2xl font-bold text-[#334155] dark:text-white">
            {value}
          </p>
          <p className="mt-1 text-xs text-[#475569] dark:text-gray-500">
            {subtitle}
          </p>
        </div>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-[15px] ${colorMap[color]}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

function RecentTripsTable() {
  const trips = [
    {
      id: "VJ-001",
      origin: "Planta Viacha",
      destination: "Almacén Santa Cruz",
      vehicle: "1234-ABC",
      status: "in_progress",
    },
    {
      id: "VJ-002",
      origin: "Centro Oruro",
      destination: "Planta Cochabamba",
      vehicle: "5678-DEF",
      status: "pending",
    },
    {
      id: "VJ-003",
      origin: "Almacén La Paz",
      destination: "Centro Sucre",
      vehicle: "9012-GHI",
      status: "completed",
    },
    {
      id: "VJ-004",
      origin: "Planta Tarija",
      destination: "Almacén Potosí",
      vehicle: "3456-JKL",
      status: "completed",
    },
    {
      id: "VJ-005",
      origin: "Centro La Paz",
      destination: "Planta Trinidad",
      vehicle: "7890-MNO",
      status: "cancelled",
    },
  ];

  const statusMap: Record<string, { label: string; className: string }> = {
    pending: {
      label: "Pendiente",
      className:
        "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400",
    },
    in_progress: {
      label: "En Progreso",
      className:
        "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400",
    },
    completed: {
      label: "Completado",
      className:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
    },
    cancelled: {
      label: "Cancelado",
      className: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400",
    },
  };

  return (
    <div className="rounded-[15px] border border-gray-200 bg-white dark:border-white/10 dark:bg-[#1E293B]">
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-white/10">
        <h3 className="text-base font-semibold text-[#334155] dark:text-white">
          Últimos Viajes
        </h3>
        <a
          href="/dashboard/trips"
          className="text-sm font-medium text-[#1E5A9E] hover:text-[#0A3D62] dark:text-[#D4AF37] dark:hover:text-[#EFBF04]"
        >
          Ver todos →
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 dark:border-white/5">
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                ID
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Origen
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Destino
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Vehículo
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Estado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {trips.map((trip) => {
              const status = statusMap[trip.status];
              return (
                <tr
                  key={trip.id}
                  className="transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
                >
                  <td className="px-5 py-3 text-sm font-medium text-[#334155] dark:text-white">
                    {trip.id}
                  </td>
                  <td className="px-5 py-3 text-sm text-[#475569] dark:text-gray-400">
                    {trip.origin}
                  </td>
                  <td className="px-5 py-3 text-sm text-[#475569] dark:text-gray-400">
                    {trip.destination}
                  </td>
                  <td className="px-5 py-3 text-sm font-mono text-[#475569] dark:text-gray-400">
                    {trip.vehicle}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AlertsCard() {
  const alerts = [
    {
      message: "SOAT del vehículo 1234-ABC vence en 5 días",
      type: "warning",
    },
    {
      message: "Inspección técnica de 5678-DEF vencida",
      type: "danger",
    },
    {
      message: "Seguro de 9012-GHI vence en 15 días",
      type: "info",
    },
  ];

  const typeMap: Record<string, string> = {
    warning: "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-500/10",
    danger: "border-l-red-500 bg-red-50 dark:bg-red-500/10",
    info: "border-l-blue-500 bg-blue-50 dark:bg-blue-500/10",
  };

  return (
    <div className="rounded-[15px] border border-gray-200 bg-white dark:border-white/10 dark:bg-[#1E293B]">
      <div className="flex items-center gap-2 border-b border-gray-200 px-5 py-4 dark:border-white/10">
        <AlertTriangle className="h-4 w-4 text-[#D4AF37]" />
        <h3 className="text-base font-semibold text-[#334155] dark:text-white">
          Alertas
        </h3>
      </div>
      <div className="space-y-3 p-5">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className={`rounded-lg border-l-4 p-3 ${typeMap[alert.type]}`}
          >
            <p className="text-sm text-[#334155] dark:text-gray-200">
              {alert.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickFinanceCard() {
  return (
    <div className="rounded-[15px] border border-gray-200 bg-white dark:border-white/10 dark:bg-[#1E293B]">
      <div className="flex items-center gap-2 border-b border-gray-200 px-5 py-4 dark:border-white/10">
        <Wallet className="h-4 w-4 text-[#D4AF37]" />
        <h3 className="text-base font-semibold text-[#334155] dark:text-white">
          Resumen Financiero (Mes)
        </h3>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            <span className="text-sm text-[#475569] dark:text-gray-400">
              Ingresos
            </span>
          </div>
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            Bs. 125,400.00
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-red-500" />
            <span className="text-sm text-[#475569] dark:text-gray-400">
              Egresos
            </span>
          </div>
          <span className="text-sm font-semibold text-red-600 dark:text-red-400">
            Bs. 87,650.00
          </span>
        </div>
        <hr className="border-gray-200 dark:border-white/10" />
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#334155] dark:text-gray-200">
            Balance
          </span>
          <span className="text-base font-bold text-[#0A3D62] dark:text-[#D4AF37]">
            Bs. 37,750.00
          </span>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h2 className="text-2xl font-bold text-[#334155] dark:text-white">
          Dashboard
        </h2>
        <p className="text-sm text-[#475569] dark:text-gray-400">
          Resumen general de las operaciones
        </p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Viajes Activos"
          value="12"
          subtitle="3 en progreso hoy"
          icon={Route}
          color="blue"
        />
        <StatCard
          title="Vehículos"
          value="28"
          subtitle="24 activos"
          icon={Truck}
          color="gold"
        />
        <StatCard
          title="Conductores"
          value="35"
          subtitle="30 activos"
          icon={Users}
          color="green"
        />
        <StatCard
          title="Ingresos del Mes"
          value="Bs. 125,400"
          subtitle="+12.5% vs mes anterior"
          icon={Wallet}
          color="gray"
        />
      </div>

      {/* Contenido principal */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Tabla de viajes recientes */}
        <div className="xl:col-span-2">
          <RecentTripsTable />
        </div>

        {/* Panel lateral */}
        <div className="space-y-6">
          <AlertsCard />
          <QuickFinanceCard />
        </div>
      </div>
    </div>
  );
}
