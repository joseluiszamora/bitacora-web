"use client";

import { ThemeToggle } from "@/components/theme-toggle";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#334155] dark:text-white">
          Configuración
        </h2>
        <p className="text-sm text-[#475569] dark:text-gray-400">
          Ajustes del panel de administración
        </p>
      </div>

      {/* Tema */}
      <div className="rounded-[15px] border border-gray-200 bg-white dark:border-white/10 dark:bg-[#1E293B]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-white/10">
          <h3 className="text-base font-semibold text-[#334155] dark:text-white">
            Apariencia
          </h3>
        </div>
        <div className="flex items-center justify-between p-5">
          <div>
            <p className="text-sm font-medium text-[#334155] dark:text-gray-200">
              Modo de color
            </p>
            <p className="text-xs text-[#475569] dark:text-gray-400">
              Alterna entre modo claro y oscuro
            </p>
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Información del sistema */}
      <div className="rounded-[15px] border border-gray-200 bg-white dark:border-white/10 dark:bg-[#1E293B]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-white/10">
          <h3 className="text-base font-semibold text-[#334155] dark:text-white">
            Información del Sistema
          </h3>
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#475569] dark:text-gray-400">
              Versión
            </span>
            <span className="text-sm font-medium text-[#334155] dark:text-gray-200">
              1.0.0
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#475569] dark:text-gray-400">
              Backend
            </span>
            <span className="text-sm font-medium text-[#334155] dark:text-gray-200">
              Supabase
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#475569] dark:text-gray-400">
              País
            </span>
            <span className="text-sm font-medium text-[#334155] dark:text-gray-200">
              Bolivia 🇧🇴
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#475569] dark:text-gray-400">
              Moneda
            </span>
            <span className="text-sm font-medium text-[#334155] dark:text-gray-200">
              Bolivianos (Bs.)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
