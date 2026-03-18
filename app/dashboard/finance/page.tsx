"use client";

import { useState, useEffect, useCallback } from "react";
import { Wallet, FolderOpen, Tags, Loader2, RefreshCw } from "lucide-react";

// Tipos
import type {
  FinanceGroup,
  FinanceCategory,
  FinanceRecord,
  FinanceRecordFilters,
  FinanceRecordType,
} from "@/lib/types/finance";

// Server actions
import {
  getFinanceGroups,
  createFinanceGroup,
  updateFinanceGroup,
  deleteFinanceGroup,
  getFinanceCategories,
  createFinanceCategory,
  updateFinanceCategory,
  deleteFinanceCategory,
  getFinanceRecords,
  createFinanceRecord,
  updateFinanceRecord,
  deleteFinanceRecord,
  getCompanyUsers,
} from "@/lib/actions/finance";

// Componentes
import { FinanceSummaryCards } from "@/components/finance/finance-summary-cards";
import { FinanceRecordsTable } from "@/components/finance/finance-records-table";
import { FinanceRecordFiltersBar } from "@/components/finance/finance-record-filters";
import { FinanceRecordForm } from "@/components/finance/finance-record-form";
import { FinanceGroupsTable } from "@/components/finance/finance-groups-table";
import { FinanceGroupForm } from "@/components/finance/finance-group-form";
import { FinanceCategoriesTable } from "@/components/finance/finance-categories-table";
import { FinanceCategoryForm } from "@/components/finance/finance-category-form";

type Tab = "records" | "groups" | "categories";

export default function FinancePage() {
  // ============================
  // Estado general
  // ============================
  const [activeTab, setActiveTab] = useState<Tab>("records");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [loadErrors, setLoadErrors] = useState<string[]>([]);

  // ============================
  // Datos
  // ============================
  const [groups, setGroups] = useState<FinanceGroup[]>([]);
  const [categories, setCategories] = useState<FinanceCategory[]>([]);
  const [records, setRecords] = useState<FinanceRecord[]>([]);
  const [users, setUsers] = useState<
    { id: string; full_name: string | null }[]
  >([]);

  // ============================
  // Filtros de registros
  // ============================
  const [filters, setFilters] = useState<FinanceRecordFilters>({});

  // ============================
  // Modales
  // ============================
  const [showRecordForm, setShowRecordForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState<FinanceRecord | null>(
    null,
  );
  const [showGroupForm, setShowGroupForm] = useState(false);
  const [editingGroup, setEditingGroup] = useState<FinanceGroup | null>(null);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<FinanceCategory | null>(null);

  // ============================
  // Toast
  // ============================
  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // ============================
  // Cargar datos
  // ============================
  const loadData = useCallback(async () => {
    setLoading(true);
    setLoadErrors([]);
    try {
      const [groupsRes, categoriesRes, recordsRes, usersRes] =
        await Promise.all([
          getFinanceGroups(),
          getFinanceCategories(),
          getFinanceRecords(filters),
          getCompanyUsers(),
        ]);

      // Siempre actualizar el estado, usando array vacío como fallback
      setGroups(groupsRes.data ?? []);
      setCategories(categoriesRes.data ?? []);
      setRecords(recordsRes.data ?? []);
      setUsers(usersRes.data ?? []);

      // Mostrar errores si los hay
      const errors = [
        groupsRes.error && `Grupos: ${groupsRes.error}`,
        categoriesRes.error && `Categorías: ${categoriesRes.error}`,
        recordsRes.error && `Registros: ${recordsRes.error}`,
        usersRes.error && `Usuarios: ${usersRes.error}`,
      ].filter(Boolean) as string[];

      if (errors.length > 0) {
        console.error("Errores al cargar datos financieros:", errors);
        setLoadErrors(errors);
      }
    } catch (err) {
      console.error("Error al cargar datos financieros:", err);
      setLoadErrors([
        err instanceof Error
          ? err.message
          : "Error desconocido al cargar datos",
      ]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ============================
  // CRUD Registros
  // ============================
  const handleCreateRecord = async (data: {
    group_id: string;
    category_id: string;
    type: FinanceRecordType;
    amount: number;
    responsible_user_id?: string;
    description: string;
    record_date: string;
  }) => {
    setSubmitting(true);
    try {
      const result = await createFinanceRecord(data);
      if (result.error) throw new Error(result.error);
      showToast("Registro creado exitosamente", "success");
      setShowRecordForm(false);
      loadData();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Error al crear registro",
        "error",
      );
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateRecord = async (data: {
    group_id: string;
    category_id: string;
    type: FinanceRecordType;
    amount: number;
    responsible_user_id?: string;
    description: string;
    record_date: string;
  }) => {
    if (!editingRecord) return;
    setSubmitting(true);
    try {
      const result = await updateFinanceRecord(editingRecord.id, data);
      if (result.error) throw new Error(result.error);
      showToast("Registro actualizado exitosamente", "success");
      setEditingRecord(null);
      loadData();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Error al actualizar registro",
        "error",
      );
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteRecord = async (id: string) => {
    const result = await deleteFinanceRecord(id);
    if (result.error) {
      showToast(result.error, "error");
    } else {
      showToast("Registro eliminado", "success");
      loadData();
    }
  };

  // ============================
  // CRUD Grupos
  // ============================
  const handleCreateGroup = async (data: {
    name: string;
    description: string;
    is_active: boolean;
  }) => {
    setSubmitting(true);
    try {
      const result = await createFinanceGroup(data);
      if (result.error) throw new Error(result.error);
      showToast("Grupo creado exitosamente", "success");
      setShowGroupForm(false);
      loadData();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Error al crear grupo",
        "error",
      );
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateGroup = async (data: {
    name: string;
    description: string;
    is_active: boolean;
  }) => {
    if (!editingGroup) return;
    setSubmitting(true);
    try {
      const result = await updateFinanceGroup(editingGroup.id, data);
      if (result.error) throw new Error(result.error);
      showToast("Grupo actualizado exitosamente", "success");
      setEditingGroup(null);
      loadData();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Error al actualizar grupo",
        "error",
      );
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteGroup = async (id: string) => {
    const result = await deleteFinanceGroup(id);
    if (result.error) {
      showToast(result.error, "error");
    } else {
      showToast("Grupo eliminado", "success");
      loadData();
    }
  };

  // ============================
  // CRUD Categorías
  // ============================
  const handleCreateCategory = async (data: {
    name: string;
    description: string;
    is_active: boolean;
  }) => {
    setSubmitting(true);
    try {
      const result = await createFinanceCategory(data);
      if (result.error) throw new Error(result.error);
      showToast("Categoría creada exitosamente", "success");
      setShowCategoryForm(false);
      loadData();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Error al crear categoría",
        "error",
      );
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateCategory = async (data: {
    name: string;
    description: string;
    is_active: boolean;
  }) => {
    if (!editingCategory) return;
    setSubmitting(true);
    try {
      const result = await updateFinanceCategory(editingCategory.id, data);
      if (result.error) throw new Error(result.error);
      showToast("Categoría actualizada exitosamente", "success");
      setEditingCategory(null);
      loadData();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Error al actualizar categoría",
        "error",
      );
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    const result = await deleteFinanceCategory(id);
    if (result.error) {
      showToast(result.error, "error");
    } else {
      showToast("Categoría eliminada", "success");
      loadData();
    }
  };

  // ============================
  // Tabs config
  // ============================
  const tabs: { key: Tab; label: string; icon: typeof Wallet }[] = [
    { key: "records", label: "Registros", icon: Wallet },
    { key: "groups", label: "Grupos", icon: FolderOpen },
    { key: "categories", label: "Categorías", icon: Tags },
  ];

  const newButtonLabel = {
    records: "+ Nuevo Registro",
    groups: "+ Nuevo Grupo",
    categories: "+ Nueva Categoría",
  };

  const handleNewButton = () => {
    if (activeTab === "records") setShowRecordForm(true);
    else if (activeTab === "groups") setShowGroupForm(true);
    else setShowCategoryForm(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#334155] dark:text-white">
            Finanzas
          </h2>
          <p className="text-sm text-[#475569] dark:text-gray-400">
            Gestión de ingresos, egresos, grupos y categorías financieras
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            disabled={loading}
            className="flex h-10 w-10 items-center justify-center rounded-[15px] border border-gray-200 text-[#475569] transition-colors hover:bg-gray-50 dark:border-white/10 dark:text-gray-400 dark:hover:bg-white/5"
            title="Recargar datos"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={handleNewButton}
            className="flex items-center gap-2 rounded-[15px] bg-[#D4AF37] px-4 py-2.5 text-sm font-bold text-[#0A3D62] transition-colors hover:bg-[#EFBF04]"
          >
            {newButtonLabel[activeTab]}
          </button>
        </div>
      </div>

      {/* Tarjetas resumen (solo en tab registros) */}
      {activeTab === "records" && !loading && (
        <FinanceSummaryCards records={records} />
      )}

      {/* Tabs */}
      <div className="flex gap-1 rounded-[15px] border border-gray-200 bg-gray-50 p-1 dark:border-white/10 dark:bg-white/5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? "bg-white text-[#0A3D62] shadow-sm dark:bg-[#1E293B] dark:text-white"
                  : "text-[#475569] hover:text-[#334155] dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
              {/* Badge con conteo */}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  activeTab === tab.key
                    ? "bg-[#D4AF37]/20 text-[#D4AF37]"
                    : "bg-gray-200 text-[#475569] dark:bg-white/10 dark:text-gray-500"
                }`}
              >
                {tab.key === "records"
                  ? records.length
                  : tab.key === "groups"
                    ? groups.length
                    : categories.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
        </div>
      )}

      {/* Errores de carga */}
      {!loading && loadErrors.length > 0 && (
        <div className="rounded-[15px] border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
          <p className="mb-1 text-sm font-semibold text-red-700 dark:text-red-400">
            ⚠️ Errores al cargar datos:
          </p>
          <ul className="space-y-1">
            {loadErrors.map((err, i) => (
              <li key={i} className="text-xs text-red-600 dark:text-red-400">
                • {err}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Contenido por Tab */}
      {!loading && activeTab === "records" && (
        <div className="space-y-4">
          <FinanceRecordFiltersBar
            filters={filters}
            groups={groups}
            categories={categories}
            onChange={setFilters}
            onClear={() => setFilters({})}
          />
          <FinanceRecordsTable
            records={records}
            onEdit={(record) => setEditingRecord(record)}
            onDelete={handleDeleteRecord}
          />
        </div>
      )}

      {!loading && activeTab === "groups" && (
        <FinanceGroupsTable
          groups={groups}
          onEdit={(group) => setEditingGroup(group)}
          onDelete={handleDeleteGroup}
        />
      )}

      {!loading && activeTab === "categories" && (
        <FinanceCategoriesTable
          categories={categories}
          onEdit={(category) => setEditingCategory(category)}
          onDelete={handleDeleteCategory}
        />
      )}

      {/* ============================
          Modales
          ============================ */}

      {/* Nuevo Registro */}
      {showRecordForm && (
        <FinanceRecordForm
          groups={groups}
          categories={categories}
          users={users}
          onSubmit={handleCreateRecord}
          onClose={() => setShowRecordForm(false)}
          loading={submitting}
        />
      )}

      {/* Editar Registro */}
      {editingRecord && (
        <FinanceRecordForm
          record={editingRecord}
          groups={groups}
          categories={categories}
          users={users}
          onSubmit={handleUpdateRecord}
          onClose={() => setEditingRecord(null)}
          loading={submitting}
        />
      )}

      {/* Nuevo Grupo */}
      {showGroupForm && (
        <FinanceGroupForm
          onSubmit={handleCreateGroup}
          onClose={() => setShowGroupForm(false)}
          loading={submitting}
        />
      )}

      {/* Editar Grupo */}
      {editingGroup && (
        <FinanceGroupForm
          group={editingGroup}
          onSubmit={handleUpdateGroup}
          onClose={() => setEditingGroup(null)}
          loading={submitting}
        />
      )}

      {/* Nueva Categoría */}
      {showCategoryForm && (
        <FinanceCategoryForm
          onSubmit={handleCreateCategory}
          onClose={() => setShowCategoryForm(false)}
          loading={submitting}
        />
      )}

      {/* Editar Categoría */}
      {editingCategory && (
        <FinanceCategoryForm
          category={editingCategory}
          onSubmit={handleUpdateCategory}
          onClose={() => setEditingCategory(null)}
          loading={submitting}
        />
      )}

      {/* Toast de notificaciones */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-[15px] px-5 py-3 text-sm font-medium text-white shadow-lg transition-all ${
            toast.type === "success" ? "bg-[#15803D]" : "bg-red-600"
          }`}
        >
          {toast.type === "success" ? "✅" : "❌"} {toast.message}
        </div>
      )}
    </div>
  );
}
