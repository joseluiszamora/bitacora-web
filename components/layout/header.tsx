"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import { Bell, Search, LogOut, User, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface UserProfile {
  full_name: string | null;
  email: string | null;
  role: string;
  avatar_url: string | null;
}

function getInitials(name: string | null, email: string | null): string {
  if (name) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }
  if (email) {
    return email.slice(0, 2).toUpperCase();
  }
  return "US";
}

const roleLabels: Record<string, string> = {
  super_admin: "Super Admin",
  admin: "Administrador",
  supervisor: "Supervisor",
  driver: "Conductor",
  finance: "Finanzas",
  client_admin: "Admin Cliente",
  client_user: "Usuario Cliente",
};

export function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data } = await supabase
          .from("profiles")
          .select("full_name, role, avatar_url")
          .eq("id", user.id)
          .single();

        setProfile({
          full_name: data?.full_name || null,
          email: user.email || null,
          role: data?.role || "admin",
          avatar_url: data?.avatar_url || null,
        });
      }
    }
    loadProfile();
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  };

  const displayName = profile?.full_name || profile?.email || "Usuario";
  const displayEmail = profile?.email || "";
  const initials = getInitials(
    profile?.full_name ?? null,
    profile?.email ?? null,
  );
  const roleLabel = roleLabels[profile?.role || ""] || profile?.role || "";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6 dark:border-white/10 dark:bg-[#0F172A]">
      {/* Barra de búsqueda */}
      <div className="relative max-w-md flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar..."
          className="h-10 w-full rounded-[15px] border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm text-gray-700 placeholder-gray-400 outline-none transition-colors focus:border-[#1E5A9E] focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:placeholder-gray-500 dark:focus:border-[#D4AF37] dark:focus:bg-white/10"
        />
      </div>

      {/* Acciones */}
      <div className="flex items-center gap-2">
        {/* Tema - visible solo en móvil o cuando sidebar está colapsado */}
        <div className="lg:hidden">
          <ThemeToggle />
        </div>

        {/* Notificaciones */}
        <button className="relative flex h-9 w-9 items-center justify-center rounded-[15px] text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/10">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#D4AF37]" />
        </button>

        {/* Separador */}
        <div className="mx-2 h-6 w-px bg-gray-200 dark:bg-white/10" />

        {/* Menú de usuario */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 rounded-[15px] px-2 py-1.5 transition-colors hover:bg-gray-100 dark:hover:bg-white/10"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A3D62] text-xs font-bold text-white dark:bg-[#1E5A9E]">
              {initials}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {displayName}
              </p>
              <p className="text-[11px] text-gray-400">
                {roleLabel || displayEmail}
              </p>
            </div>
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </button>

          {/* Dropdown */}
          {menuOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-[15px] border border-gray-200 bg-white py-1 shadow-lg dark:border-white/10 dark:bg-[#1E293B]">
              <a
                href="/dashboard/profile"
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-white/10"
              >
                <User className="h-4 w-4" />
                Mi Perfil
              </a>
              <hr className="my-1 border-gray-200 dark:border-white/10" />
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-500/10"
              >
                <LogOut className="h-4 w-4" />
                {loggingOut ? "Cerrando..." : "Cerrar Sesión"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
