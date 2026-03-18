"use client";

import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import type { FinanceCategory } from "@/lib/types/finance";

interface Props {
  category?: FinanceCategory | null;
  onSubmit: (data: {
    name: string;
    description: string;
    is_active: boolean;
  }) => Promise<void>;
  onClose: () => void;
  loading?: boolean;
}

export function FinanceCategoryForm({
  category,
  onSubmit,
  onClose,
  loading,
}: Props) {
  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(category?.description || "");
  const [isActive, setIsActive] = useState(category?.is_active ?? true);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("El nombre es requerido");
      return;
    }

    try {
      await onSubmit({ name, description, is_active: isActive });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-[15px] bg-white shadow-xl dark:bg-[#1E293B]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-white/10">
          <h3 className="text-lg font-bold text-[#334155] dark:text-white">
            {category ? "Editar Categoría" : "Nueva Categoría"}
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

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Combustible"
              className="w-full rounded-[15px] border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-300">
              Descripción
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descripción de la categoría..."
              rows={3}
              className="w-full rounded-[15px] border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#334155] outline-none transition-colors focus:border-[#D4AF37] dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:focus:border-[#D4AF37]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={isActive}
              onClick={() => setIsActive(!isActive)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                isActive ? "bg-[#15803D]" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform shadow-sm ${
                  isActive ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <span className="text-sm text-[#334155] dark:text-gray-300">
              {isActive ? "Activa" : "Inactiva"}
            </span>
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
              {category ? "Guardar Cambios" : "Crear Categoría"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
