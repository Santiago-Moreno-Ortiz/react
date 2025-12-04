// app/favorites/page.tsx
"use client";
import { useAuthStore } from "@/stores/authStore";
import Button from "@/components/ui/Button";

export default function FavoritesPage() {
  const favorites = useAuthStore((s) => s.favorites);
  const removeFavorite = useAuthStore((s) => s.removeFavorite);

  return (
    <div>
      <h2>Mis Favoritos</h2>
      {favorites.length === 0 ? <p>No hay favoritos</p> : (
        <ul>
          {favorites.map((f) => (
            <li key={f} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ textTransform: "capitalize" }}>{f}</span>
              <Button onClick={() => removeFavorite(f)}>Eliminar</Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
