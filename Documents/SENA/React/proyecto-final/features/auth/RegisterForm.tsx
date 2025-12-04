// app/auth/register/page.tsx
"use client";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function RegisterPage() {
  const { register } = useAuth();
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  function submit(e: any) {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) return alert("Completa los campos");
    register(form);
    alert("Registrado ✅. Ahora inicie sesión.");
    window.location.href = "/auth/login";
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 480 }}>
      <h2>Registro</h2>
      <input placeholder="Usuario" onChange={(e) => setForm({ ...form, username: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Contraseña" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button type="submit">Registrarme</button>
    </form>
  );
}
