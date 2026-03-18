"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Correo y contraseña son requeridos" };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // Mensajes de error en español
    const messages: Record<string, string> = {
      "Invalid login credentials": "Correo o contraseña incorrectos",
      "Email not confirmed": "El correo no ha sido confirmado",
      "Too many requests": "Demasiados intentos, intenta más tarde",
    };
    return { error: messages[error.message] || error.message };
  }

  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function getSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "*, company:companies(id, name), client_company:client_companies(id, name)",
    )
    .eq("id", user.id)
    .single();

  return profile;
}
