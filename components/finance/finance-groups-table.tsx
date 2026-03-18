"use client";

import { Trash2, Pencil, AlertTriangle } from "lucide-react";
import { useState } from "react";
import type { FinanceGroup } from "@/lib/types/finance";

interface Props {
  groups: FinanceGroup[];
  onEdit: (group: FinanceGroup) => void;
  onDelete: (id: string) => Promise<void>;
}

export function FinanceGroupsTable({ groups, onEdit, onDelete }: Props) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  };

  if (groups.length === 0) {
    return (
      <div className="rounded-[15px] border border-gray-200 bg-white p-12 text-center dark:border-white/10 dark:bg-[#1E293B]">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-white/5">
          <AlertTriangle className="h-6 w-6 text-[#475569] dark:text-gray-500" />
        </div>
        <p className="text-sm font-medium text-[#334155] dark:text-gray-300">
          No hay grupos financieros
        </p>
        <p className="mt-1 text-xs text-[#475569] dark:text-gray-500">
          Crea tu primer grupo para organizar los registros financieros.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[15px] border border-gray-200 bg-white dark:border-white/10 dark:bg-[#1E293B]">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/5">
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
              Nombre
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
              Descripción
            </th>
            <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
              Estado
            </th>
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-white/5">
          {groups.map((group) => (
            <tr
              key={group.id}
              className="transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
            >
              <td className="px-6 py-4">
                <span className="text-sm font-medium text-[#334155] dark:text-white">
                  {group.name}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm text-[#475569] dark:text-gray-400">
                  {group.description || "—"}
                </span>
              </td>
              <td className="px-6 py-4 text-center">
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    group.is_active
                      ? "bg-green-50 text-[#15803D] dark:bg-green-900/20 dark:text-green-400"
                      : "bg-gray-100 text-[#475569] dark:bg-white/10 dark:text-gray-400"
                  }`}
                >
                  {group.is_active ? "Activo" : "Inactivo"}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onEdit(group)}
                    className="rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-blue-50 hover:text-blue-600 dark:text-gray-400 dark:hover:bg-blue-900/20 dark:hover:text-blue-400"
                    title="Editar"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  {confirmDeleteId === group.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleDelete(group.id)}
                        disabled={deletingId === group.id}
                        className="rounded-lg bg-red-600 px-2 py-1 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
                      >
                        {deletingId === group.id ? "..." : "Sí"}
                      </button>
                      <button
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-lg bg-gray-200 px-2 py-1 text-xs font-medium text-[#334155] hover:bg-gray-300 dark:bg-white/10 dark:text-gray-300 dark:hover:bg-white/20"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmDeleteId(group.id)}
                      className="rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-red-50 hover:text-red-600 dark:text-gray-400 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                      title="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
