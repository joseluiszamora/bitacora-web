"use client";

import {
  Trash2,
  Pencil,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { useState } from "react";
import type { FinanceRecord } from "@/lib/types/finance";

interface Props {
  records: FinanceRecord[];
  onEdit: (record: FinanceRecord) => void;
  onDelete: (id: string) => Promise<void>;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("es-BO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function FinanceRecordsTable({ records, onEdit, onDelete }: Props) {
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

  if (records.length === 0) {
    return (
      <div className="rounded-[15px] border border-gray-200 bg-white p-12 text-center dark:border-white/10 dark:bg-[#1E293B]">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-white/5">
          <AlertTriangle className="h-6 w-6 text-[#475569] dark:text-gray-500" />
        </div>
        <p className="text-sm font-medium text-[#334155] dark:text-gray-300">
          No hay registros financieros
        </p>
        <p className="mt-1 text-xs text-[#475569] dark:text-gray-500">
          Crea tu primer registro para comenzar a gestionar las finanzas.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[15px] border border-gray-200 bg-white dark:border-white/10 dark:bg-[#1E293B]">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/5">
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Fecha
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Descripción
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Grupo
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Categoría
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Responsable
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Monto (Bs.)
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-gray-400">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {records.map((record) => (
              <tr
                key={record.id}
                className="transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
              >
                <td className="whitespace-nowrap px-6 py-4">
                  <span className="text-sm text-[#334155] dark:text-gray-300">
                    {formatDate(record.record_date)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      record.type === "INCOME"
                        ? "bg-green-50 text-[#15803D] dark:bg-green-900/20 dark:text-green-400"
                        : "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                    }`}
                  >
                    {record.type === "INCOME" ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {record.type === "INCOME" ? "Ingreso" : "Egreso"}
                  </span>
                </td>
                <td className="max-w-50 px-6 py-4">
                  <span className="truncate text-sm text-[#334155] dark:text-white">
                    {record.description || "—"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-[#475569] dark:text-gray-400">
                    {record.group?.name || "—"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-[#475569] dark:text-gray-400">
                    {record.category?.name || "—"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-[#475569] dark:text-gray-400">
                    {record.responsible_user?.full_name || "—"}
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <span
                    className={`text-sm font-semibold ${
                      record.type === "INCOME"
                        ? "text-[#15803D] dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {record.type === "INCOME" ? "+" : "-"}{" "}
                    {formatCurrency(Number(record.amount))}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(record)}
                      className="rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-blue-50 hover:text-blue-600 dark:text-gray-400 dark:hover:bg-blue-900/20 dark:hover:text-blue-400"
                      title="Editar"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    {confirmDeleteId === record.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleDelete(record.id)}
                          disabled={deletingId === record.id}
                          className="rounded-lg bg-red-600 px-2 py-1 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          {deletingId === record.id ? "..." : "Sí"}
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
                        onClick={() => setConfirmDeleteId(record.id)}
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
    </div>
  );
}
