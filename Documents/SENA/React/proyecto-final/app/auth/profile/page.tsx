// app/auth/profile/page.tsx
"use client";
import { useAuthStore } from "@/stores/authStore";

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const favorites = useAuthStore((s) => s.favorites);

  if (!user) return <div>Debes iniciar sesión</div>;

  return (
    <div>
      <h2>Perfil</h2>
      <p><strong>Usuario:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>

      <h3>Favoritos</h3>
      <ul>
        {favorites.length === 0 ? <li>No hay favoritos</li> : favorites.map((f) => <li key={f}>{f}</li>)}
      </ul>
    </div>
  );
}
