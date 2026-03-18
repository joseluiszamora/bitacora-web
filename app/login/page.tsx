"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Truck, Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Correo y contraseña son requeridos");
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        // Mensajes de error en español
        const messages: Record<string, string> = {
          "Invalid login credentials": "Correo o contraseña incorrectos",
          "Email not confirmed": "El correo no ha sido confirmado",
          "Too many requests": "Demasiados intentos, intenta más tarde",
          "User not found": "Usuario no encontrado",
        };
        setError(messages[authError.message] || authError.message);
        return;
      }

      // Redirigir al dashboard tras login exitoso
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Error de conexión. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 dark:bg-[#0F172A]">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-[15px] bg-[#0A3D62] shadow-lg">
            <Truck className="h-8 w-8 text-[#D4AF37]" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#0A3D62] dark:text-white">
            BITACORA
          </h1>
          <p className="mt-1 text-sm text-[#475569] dark:text-gray-400">
            Panel de Administración
          </p>
        </div>

        {/* Formulario */}
        <div className="rounded-[15px] border border-gray-200 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#1E293B]">
          <h2 className="mb-6 text-lg font-semibold text-[#334155] dark:text-white">
            Iniciar Sesión
          </h2>

          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-200"
              >
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@empresa.com"
                required
                className="h-11 w-full rounded-[15px] border border-gray-200 bg-gray-50 px-4 text-sm text-gray-700 placeholder-gray-400 outline-none transition-colors focus:border-[#1E5A9E] focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:placeholder-gray-500 dark:focus:border-[#D4AF37] dark:focus:bg-white/10"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-[#334155] dark:text-gray-200"
              >
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="h-11 w-full rounded-[15px] border border-gray-200 bg-gray-50 px-4 pr-11 text-sm text-gray-700 placeholder-gray-400 outline-none transition-colors focus:border-[#1E5A9E] focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:placeholder-gray-500 dark:focus:border-[#D4AF37] dark:focus:bg-white/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center rounded-[15px] bg-[#D4AF37] text-sm font-bold text-[#0A3D62] transition-colors hover:bg-[#EFBF04] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-[#475569] dark:text-gray-500">
          BITACORA de Transporte — Bolivia 🇧🇴
        </p>
      </div>
    </div>
  );
}
