"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type {
  FinanceGroup,
  FinanceCategory,
  FinanceRecord,
  FinanceRecordFilters,
} from "@/lib/types/finance";

// ============================================================
// FINANCE GROUPS — CRUD
// ============================================================

export async function getFinanceGroups(): Promise<{
  data: FinanceGroup[] | null;
  error: string | null;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("finance_groups")
    .select("*")
    .order("name", { ascending: true });

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}

export async function createFinanceGroup(formData: {
  name: string;
  description: string;
  is_active: boolean;
}): Promise<{ data: FinanceGroup | null; error: string | null }> {
  const supabase = await createClient();

  // Obtener company_id del usuario actual
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { data: null, error: "No autenticado" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!profile?.company_id)
    return { data: null, error: "No perteneces a ninguna empresa" };

  const { data, error } = await supabase
    .from("finance_groups")
    .insert({
      company_id: profile.company_id,
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      is_active: formData.is_active,
    })
    .select()
    .single();

  if (error) {
    if (error.code === "23505")
      return { data: null, error: "Ya existe un grupo con ese nombre" };
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard/finance");
  return { data, error: null };
}

export async function updateFinanceGroup(
  id: string,
  formData: {
    name: string;
    description: string;
    is_active: boolean;
  },
): Promise<{ data: FinanceGroup | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("finance_groups")
    .update({
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      is_active: formData.is_active,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    if (error.code === "23505")
      return { data: null, error: "Ya existe un grupo con ese nombre" };
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard/finance");
  return { data, error: null };
}

export async function deleteFinanceGroup(
  id: string,
): Promise<{ error: string | null }> {
  const supabase = await createClient();

  const { error } = await supabase.from("finance_groups").delete().eq("id", id);

  if (error) {
    if (error.code === "23503")
      return {
        error:
          "No se puede eliminar: hay registros financieros asociados a este grupo",
      };
    return { error: error.message };
  }

  revalidatePath("/dashboard/finance");
  return { error: null };
}

// ============================================================
// FINANCE CATEGORIES — CRUD
// ============================================================

export async function getFinanceCategories(): Promise<{
  data: FinanceCategory[] | null;
  error: string | null;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("finance_categories")
    .select("*")
    .order("name", { ascending: true });

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}

export async function createFinanceCategory(formData: {
  name: string;
  description: string;
  is_active: boolean;
}): Promise<{ data: FinanceCategory | null; error: string | null }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { data: null, error: "No autenticado" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!profile?.company_id)
    return { data: null, error: "No perteneces a ninguna empresa" };

  const { data, error } = await supabase
    .from("finance_categories")
    .insert({
      company_id: profile.company_id,
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      is_active: formData.is_active,
    })
    .select()
    .single();

  if (error) {
    if (error.code === "23505")
      return { data: null, error: "Ya existe una categoría con ese nombre" };
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard/finance");
  return { data, error: null };
}

export async function updateFinanceCategory(
  id: string,
  formData: {
    name: string;
    description: string;
    is_active: boolean;
  },
): Promise<{ data: FinanceCategory | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("finance_categories")
    .update({
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      is_active: formData.is_active,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    if (error.code === "23505")
      return { data: null, error: "Ya existe una categoría con ese nombre" };
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard/finance");
  return { data, error: null };
}

export async function deleteFinanceCategory(
  id: string,
): Promise<{ error: string | null }> {
  const supabase = await createClient();

  const { error } = await supabase
    .from("finance_categories")
    .delete()
    .eq("id", id);

  if (error) {
    if (error.code === "23503")
      return {
        error:
          "No se puede eliminar: hay registros financieros asociados a esta categoría",
      };
    return { error: error.message };
  }

  revalidatePath("/dashboard/finance");
  return { error: null };
}

// ============================================================
// FINANCE RECORDS — CRUD con filtros
// ============================================================

export async function getFinanceRecords(
  filters?: FinanceRecordFilters,
): Promise<{
  data: FinanceRecord[] | null;
  error: string | null;
}> {
  const supabase = await createClient();

  // Construir query con joins
  let query = supabase
    .from("finance_records")
    .select(
      `
      *,
      group:finance_groups(id, name),
      category:finance_categories(id, name),
      responsible_user:profiles(id, full_name)
    `,
    )
    .order("record_date", { ascending: false });

  // Aplicar filtros
  if (filters?.group_id) {
    query = query.eq("group_id", filters.group_id);
  }
  if (filters?.category_id) {
    query = query.eq("category_id", filters.category_id);
  }
  if (filters?.type) {
    query = query.eq("type", filters.type);
  }
  if (filters?.date_from) {
    query = query.gte("record_date", filters.date_from);
  }
  if (filters?.date_to) {
    query = query.lte("record_date", filters.date_to);
  }
  if (filters?.search) {
    query = query.ilike("description", `%${filters.search}%`);
  }

  const { data, error } = await query;

  if (error) {
    // Fallback: intentar sin joins si falla la query con relaciones
    console.error("Error en query con joins:", error.message);

    let fallbackQuery = supabase
      .from("finance_records")
      .select("*")
      .order("record_date", { ascending: false });

    if (filters?.group_id)
      fallbackQuery = fallbackQuery.eq("group_id", filters.group_id);
    if (filters?.category_id)
      fallbackQuery = fallbackQuery.eq("category_id", filters.category_id);
    if (filters?.type) fallbackQuery = fallbackQuery.eq("type", filters.type);
    if (filters?.date_from)
      fallbackQuery = fallbackQuery.gte("record_date", filters.date_from);
    if (filters?.date_to)
      fallbackQuery = fallbackQuery.lte("record_date", filters.date_to);
    if (filters?.search)
      fallbackQuery = fallbackQuery.ilike("description", `%${filters.search}%`);

    const { data: fallbackData, error: fallbackError } = await fallbackQuery;

    if (fallbackError) return { data: null, error: fallbackError.message };
    return { data: fallbackData as FinanceRecord[], error: null };
  }

  return { data: data as FinanceRecord[], error: null };
}

export async function createFinanceRecord(formData: {
  group_id: string;
  category_id: string;
  type: "INCOME" | "EXPENSE";
  amount: number;
  responsible_user_id?: string;
  description: string;
  record_date: string;
}): Promise<{ data: FinanceRecord | null; error: string | null }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { data: null, error: "No autenticado" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!profile?.company_id)
    return { data: null, error: "No perteneces a ninguna empresa" };

  const { data, error } = await supabase
    .from("finance_records")
    .insert({
      company_id: profile.company_id,
      group_id: formData.group_id,
      category_id: formData.category_id,
      type: formData.type,
      amount: formData.amount,
      responsible_user_id: formData.responsible_user_id || null,
      description: formData.description.trim() || null,
      record_date: formData.record_date,
    })
    .select(
      `
      *,
      group:finance_groups(id, name),
      category:finance_categories(id, name),
      responsible_user:profiles!responsible_user_id(id, full_name)
    `,
    )
    .single();

  if (error) return { data: null, error: error.message };

  revalidatePath("/dashboard/finance");
  return { data: data as FinanceRecord, error: null };
}

export async function updateFinanceRecord(
  id: string,
  formData: {
    group_id: string;
    category_id: string;
    type: "INCOME" | "EXPENSE";
    amount: number;
    responsible_user_id?: string;
    description: string;
    record_date: string;
  },
): Promise<{ data: FinanceRecord | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("finance_records")
    .update({
      group_id: formData.group_id,
      category_id: formData.category_id,
      type: formData.type,
      amount: formData.amount,
      responsible_user_id: formData.responsible_user_id || null,
      description: formData.description.trim() || null,
      record_date: formData.record_date,
    })
    .eq("id", id)
    .select(
      `
      *,
      group:finance_groups(id, name),
      category:finance_categories(id, name),
      responsible_user:profiles!responsible_user_id(id, full_name)
    `,
    )
    .single();

  if (error) return { data: null, error: error.message };

  revalidatePath("/dashboard/finance");
  return { data: data as FinanceRecord, error: null };
}

export async function deleteFinanceRecord(
  id: string,
): Promise<{ error: string | null }> {
  const supabase = await createClient();

  const { error } = await supabase
    .from("finance_records")
    .delete()
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/dashboard/finance");
  return { error: null };
}

// ============================================================
// Helpers — obtener usuarios de la empresa para selector
// ============================================================

export async function getCompanyUsers(): Promise<{
  data: { id: string; full_name: string | null }[] | null;
  error: string | null;
}> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { data: null, error: "No autenticado" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!profile?.company_id)
    return { data: null, error: "No perteneces a ninguna empresa" };

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name")
    .eq("company_id", profile.company_id)
    .eq("is_active", true)
    .order("full_name", { ascending: true });

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}

// ============================================================
// Resumen financiero para dashboard
// ============================================================

export async function getFinanceSummary(): Promise<{
  data: {
    totalIncome: number;
    totalExpense: number;
    balance: number;
    recordCount: number;
  } | null;
  error: string | null;
}> {
  const supabase = await createClient();

  const { data: records, error } = await supabase
    .from("finance_records")
    .select("type, amount");

  if (error) return { data: null, error: error.message };

  const totalIncome = (records || [])
    .filter((r) => r.type === "INCOME")
    .reduce((sum, r) => sum + Number(r.amount), 0);

  const totalExpense = (records || [])
    .filter((r) => r.type === "EXPENSE")
    .reduce((sum, r) => sum + Number(r.amount), 0);

  return {
    data: {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      recordCount: records?.length || 0,
    },
    error: null,
  };
}
