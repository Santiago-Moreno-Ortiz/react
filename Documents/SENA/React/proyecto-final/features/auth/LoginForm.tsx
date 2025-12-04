// app/auth/login/page.tsx
"use client";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  function submit(e: any) {
    e.preventDefault();
    const ok = login(form.email, form.password);
    if (!ok) return alert("Credenciales inválidas");
    window.location.href = "/auth/profile";
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 480 }}>
      <h2>Iniciar sesión</h2>
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Contraseña" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button type="submit">Entrar</button>
    </form>
  );
}
