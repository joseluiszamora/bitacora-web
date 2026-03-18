export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#334155] dark:text-white">
          Mi Perfil
        </h2>
        <p className="text-sm text-[#475569] dark:text-gray-400">
          Información de tu cuenta
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Avatar y datos principales */}
        <div className="rounded-[15px] border border-gray-200 bg-white p-6 text-center dark:border-white/10 dark:bg-[#1E293B]">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#0A3D62] text-2xl font-bold text-white dark:bg-[#1E5A9E]">
            AD
          </div>
          <h3 className="mt-4 text-lg font-semibold text-[#334155] dark:text-white">
            Administrador
          </h3>
          <p className="text-sm text-[#475569] dark:text-gray-400">
            admin@empresa.com
          </p>
          <span className="mt-3 inline-flex rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37]">
            Administrador
          </span>
        </div>

        {/* Datos del perfil */}
        <div className="rounded-[15px] border border-gray-200 bg-white dark:border-white/10 dark:bg-[#1E293B] lg:col-span-2">
          <div className="border-b border-gray-200 px-5 py-4 dark:border-white/10">
            <h3 className="text-base font-semibold text-[#334155] dark:text-white">
              Datos del Perfil
            </h3>
          </div>
          <div className="p-5">
            <p className="text-sm text-[#475569] dark:text-gray-400">
              Los datos del perfil se cargarán desde la tabla{" "}
              <code>profiles</code> de Supabase.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
