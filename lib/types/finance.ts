// ============================================================
// Tipos del módulo financiero
// ============================================================

export interface FinanceGroup {
  id: string;
  company_id: string;
  name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
}

export interface FinanceCategory {
  id: string;
  company_id: string;
  name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
}

export type FinanceRecordType = "INCOME" | "EXPENSE";

export interface FinanceRecord {
  id: string;
  company_id: string;
  group_id: string;
  category_id: string;
  type: FinanceRecordType;
  amount: number;
  responsible_user_id: string | null;
  description: string | null;
  record_date: string;
  created_at: string;
  // Relaciones (joins)
  group?: FinanceGroup;
  category?: FinanceCategory;
  responsible_user?: {
    id: string;
    full_name: string | null;
  } | null;
}

// ============================================================
// Tipos para formularios
// ============================================================

export interface FinanceGroupFormData {
  name: string;
  description: string;
  is_active: boolean;
}

export interface FinanceCategoryFormData {
  name: string;
  description: string;
  is_active: boolean;
}

export interface FinanceRecordFormData {
  group_id: string;
  category_id: string;
  type: FinanceRecordType;
  amount: number;
  responsible_user_id: string;
  description: string;
  record_date: string;
}

// ============================================================
// Tipos para filtros
// ============================================================

export interface FinanceRecordFilters {
  group_id?: string;
  category_id?: string;
  type?: FinanceRecordType | "";
  date_from?: string;
  date_to?: string;
  search?: string;
}
