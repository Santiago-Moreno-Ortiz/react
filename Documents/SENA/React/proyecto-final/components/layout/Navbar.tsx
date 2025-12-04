// components/layout/Navbar.tsx
"use client";
import Link from "next/link";
import { useAuthStore } from "@/stores/authStore";

export default function Navbar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <nav
      style={{
        padding: 12,
        background: "#0f172a",
        color: "#fff",
        display: "flex",
        gap: 12,
        alignItems: "center",
      }}
    >
      <Link href="/">
        <strong>Mi PokeApp</strong>
      </Link>

      <Link href="/products">Pokémon</Link>
      <Link href="/dashboard">Dashboard</Link>

      <div
        style={{
          marginLeft: "auto",
          display: "flex",
          gap: 8,
          alignItems: "center",
        }}
      >
        {user ? (
          <>
            <Link href="/favorites">Favoritos</Link>
            <Link href="/profile">{user.username}</Link>
            <button
              onClick={() => {
                logout();
              }}
              style={{ padding: "6px 10px" }}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link href="auth/login">Iniciar sesión ✅</Link>
            <Link href="auth/register">Registrarme ✅</Link>
          </>
        )}
      </div>
    </nav>
  );
}
