"use client";

import { Search, X, Filter } from "lucide-react";
import type {
  FinanceGroup,
  FinanceCategory,
  FinanceRecordFilters,
} from "@/lib/types/finance";

interface Props {
  filters: FinanceRecordFilters;
  groups: FinanceGroup[];
  categories: FinanceCategory[];
  onChange: (filters: FinanceRecordFilters) => void;
  onClear: () => void;
}

export function FinanceRecordFiltersBar({
  filters,
  groups,
  categories,
  onChange,
  onClear,
}: Props) {
  const hasActiveFilters =
    filters.group_id ||
    filters.category_id ||
    filters.type ||
    filters.date_from ||
    filters.date_to ||
    filters.search;

  return (
    <div className="space-y-3">
      {/* Barra de búsqueda */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569] dark:text-gray-500" />
          <input
            type="text"
            value={filters.search || ""}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Buscar por descripción..."
            className="w-full rounded-[15px] border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#1E293B] dark:text-white dark:focus:border-[#D4AF37]"
          />
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 rounded-[15px] border border-gray-200 px-3 py-2.5 text-xs font-medium text-[#475569] transition-colors hover:bg-gray-50 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5"
          >
            <X className="h-3.5 w-3.5" />
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Filtros en línea */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-gray-400">
          <Filter className="h-3.5 w-3.5" />
          Filtros:
        </div>

        {/* Tipo */}
        <select
          value={filters.type || ""}
          onChange={(e) =>
            onChange({
              ...filters,
              type: (e.target.value as "INCOME" | "EXPENSE" | "") || undefined,
            })
          }
          className="rounded-[15px] border border-gray-200 bg-white px-3 py-1.5 text-xs text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#1E293B] dark:text-white dark:focus:border-[#D4AF37]"
        >
          <option value="">Todos los tipos</option>
          <option value="INCOME">💰 Ingresos</option>
          <option value="EXPENSE">💸 Egresos</option>
        </select>

        {/* Grupo */}
        <select
          value={filters.group_id || ""}
          onChange={(e) =>
            onChange({ ...filters, group_id: e.target.value || undefined })
          }
          className="rounded-[15px] border border-gray-200 bg-white px-3 py-1.5 text-xs text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#1E293B] dark:text-white dark:focus:border-[#D4AF37]"
        >
          <option value="">Todos los grupos</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        {/* Categoría */}
        <select
          value={filters.category_id || ""}
          onChange={(e) =>
            onChange({ ...filters, category_id: e.target.value || undefined })
          }
          className="rounded-[15px] border border-gray-200 bg-white px-3 py-1.5 text-xs text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#1E293B] dark:text-white dark:focus:border-[#D4AF37]"
        >
          <option value="">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* Rango de fechas */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-[#475569] dark:text-gray-400">
            Desde:
          </span>
          <input
            type="date"
            value={filters.date_from || ""}
            onChange={(e) =>
              onChange({ ...filters, date_from: e.target.value || undefined })
            }
            className="rounded-[15px] border border-gray-200 bg-white px-3 py-1.5 text-xs text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#1E293B] dark:text-white dark:focus:border-[#D4AF37]"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-[#475569] dark:text-gray-400">
            Hasta:
          </span>
          <input
            type="date"
            value={filters.date_to || ""}
            onChange={(e) =>
              onChange({ ...filters, date_to: e.target.value || undefined })
            }
            className="rounded-[15px] border border-gray-200 bg-white px-3 py-1.5 text-xs text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#1E293B] dark:text-white dark:focus:border-[#D4AF37]"
          />
        </div>
      </div>
    </div>
  );
}
