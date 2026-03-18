export default function TripsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#334155] dark:text-white">
            Viajes
          </h2>
          <p className="text-sm text-[#475569] dark:text-gray-400">
            Gestión de viajes y bitácoras de transporte
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-[15px] bg-[#D4AF37] px-4 py-2.5 text-sm font-bold text-[#0A3D62] transition-colors hover:bg-[#EFBF04]">
          + Nuevo Viaje
        </button>
      </div>
      <div className="rounded-[15px] border border-gray-200 bg-white p-8 text-center dark:border-white/10 dark:bg-[#1E293B]">
        <p className="text-sm text-[#475569] dark:text-gray-400">
          El módulo de viajes se conectará a las tablas <code>trips</code>,{" "}
          <code>trip_logs</code> y <code>trip_log_media</code> de Supabase.
        </p>
      </div>
    </div>
  );
}
