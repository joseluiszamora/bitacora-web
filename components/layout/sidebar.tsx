"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, type NavGroup } from "@/lib/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { ChevronLeft, ChevronRight, Truck } from "lucide-react";
import { useState } from "react";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`flex h-screen flex-col border-r border-gray-200 bg-[#0A3D62] text-white transition-all duration-300 dark:border-white/10 dark:bg-[#0F172A] ${
        collapsed ? "w-17.5" : "w-65"
      }`}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[15px] bg-[#D4AF37] text-[#0A3D62]">
          <Truck className="h-5 w-5" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <h1 className="text-base font-bold tracking-tight text-white">
              BITACORA
            </h1>
            <p className="text-[11px] font-medium text-white/50">
              Panel de Administración
            </p>
          </div>
        )}
      </div>

      {/* Navegación */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navigation.map((group: NavGroup) => (
          <div key={group.title} className="mb-5">
            {!collapsed && (
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">
                {group.title}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(item.href));
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={`flex items-center gap-3 rounded-[15px] px-3 py-2.5 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-[#D4AF37] text-[#0A3D62] shadow-lg shadow-[#D4AF37]/20"
                          : "text-white/70 hover:bg-white/10 hover:text-white"
                      } ${collapsed ? "justify-center" : ""}`}
                    >
                      <Icon className="h-4.5 w-4.5 shrink-0" />
                      {!collapsed && <span>{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer del Sidebar */}
      <div className="border-t border-white/10 px-3 py-3">
        <div
          className={`flex items-center ${collapsed ? "justify-center" : "justify-between"}`}
        >
          {!collapsed && <ThemeToggle />}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex h-9 w-9 items-center justify-center rounded-[15px] text-white/50 transition-colors hover:bg-white/10 hover:text-white"
            title={collapsed ? "Expandir menú" : "Colapsar menú"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
