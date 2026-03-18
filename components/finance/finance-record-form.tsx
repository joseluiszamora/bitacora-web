"use client";

import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import type {
  FinanceRecord,
  FinanceGroup,
  FinanceCategory,
  FinanceRecordType,
} from "@/lib/types/finance";

interface Props {
  record?: FinanceRecord | null;
  groups: FinanceGroup[];
  categories: FinanceCategory[];
  users: { id: string; full_name: string | null }[];
  onSubmit: (data: {
    group_id: string;
    category_id: string;
    type: FinanceRecordType;
    amount: number;
    responsible_user_id?: string;
    description: string;
    record_date: string;
  }) => Promise<void>;
  onClose: () => void;
  loading?: boolean;
}

export function FinanceRecordForm({
  record,
  groups,
  categories,
  users,
  onSubmit,
  onClose,
  loading,
}: Props) {
  const [groupId, setGroupId] = useState(record?.group_id || "");
  const [categoryId, setCategoryId] = useState(record?.category_id || "");
  const [type, setType] = useState<FinanceRecordType>(
    record?.type || "EXPENSE",
  );
  const [amount, setAmount] = useState(record?.amount?.toString() || "");
  const [responsibleUserId, setResponsibleUserId] = useState(
    record?.responsible_user_id || "",
  );
  const [description, setDescription] = useState(record?.description || "");
  const [recordDate, setRecordDate] = useState(
    record?.record_date || new Date().toISOString().split("T")[0],
  );
  const [error, setError] = useState("");

  const activeGroups = groups.filter((g) => g.is_active);
  const activeCategories = categories.filter((c) => c.is_active);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!groupId) {
      setError("Selecciona un grupo");
      return;
    }
    if (!categoryId) {
      setError("Selecciona una categoría");
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setError("El monto debe ser mayor a 0");
      return;
    }
    if (!recordDate) {
      setError("La fecha es requerida");
      return;
    }

    try {
      await onSubmit({
        group_id: groupId,
        category_id: categoryId,
        type,
        amount: Number(amount),
        responsible_user_id: responsibleUserId || undefined,
        description,
        record_date: recordDate,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-[15px] bg-white shadow-xl dark:bg-[#1E293B]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-white/10">
          <h3 className="text-lg font-bold text-[#334155] dark:text-white">
            {record ? "Editar Registro" : "Nuevo Registro Financiero"}
          </h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-[#475569] transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Tipo: Ingreso / Egreso */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
              Tipo <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setType("INCOME")}
                className={`flex-1 rounded-[15px] py-2.5 text-sm font-bold transition-colors ${
                  type === "INCOME"
                    ? "bg-[#15803D] text-white shadow-lg shadow-green-500/20"
                    : "border border-gray-200 text-[#475569] hover:bg-gray-50 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5"
                }`}
              >
                💰 Ingreso
              </button>
              <button
                type="button"
                onClick={() => setType("EXPENSE")}
                className={`flex-1 rounded-[15px] py-2.5 text-sm font-bold transition-colors ${
                  type === "EXPENSE"
                    ? "bg-red-600 text-white shadow-lg shadow-red-500/20"
                    : "border border-gray-200 text-[#475569] hover:bg-gray-50 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5"
                }`}
              >
                💸 Egreso
              </button>
            </div>
          </div>

          {/* Monto y Fecha */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
                Monto (Bs.) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full rounded-[15px] border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:focus:border-[#D4AF37]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
                Fecha <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={recordDate}
                onChange={(e) => setRecordDate(e.target.value)}
                className="w-full rounded-[15px] border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:focus:border-[#D4AF37]"
              />
            </div>
          </div>

          {/* Grupo y Categoría */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
                Grupo <span className="text-red-500">*</span>
              </label>
              <select
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                className="w-full rounded-[15px] border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:focus:border-[#D4AF37]"
              >
                <option value="">Seleccionar grupo...</option>
                {activeGroups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
                Categoría <span className="text-red-500">*</span>
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-[15px] border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:focus:border-[#D4AF37]"
              >
                <option value="">Seleccionar categoría...</option>
                {activeCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Responsable */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
              Responsable
            </label>
            <select
              value={responsibleUserId}
              onChange={(e) => setResponsibleUserId(e.target.value)}
              className="w-full rounded-[15px] border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:focus:border-[#D4AF37]"
            >
              <option value="">Sin asignar</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.full_name || "Sin nombre"}
                </option>
              ))}
            </select>
          </div>

          {/* Descripción */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
              Descripción
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalle del movimiento financiero..."
              rows={3}
              className="w-full rounded-[15px] border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:focus:border-[#D4AF37]"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[15px] border border-gray-200 px-4 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-gray-50 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-[15px] bg-[#D4AF37] px-4 py-2.5 text-sm font-bold text-[#0A3D62] transition-colors hover:bg-[#EFBF04] disabled:opacity-50"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {record ? "Guardar Cambios" : "Crear Registro"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
