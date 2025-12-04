// app/products/page.tsx
"use client";
import React, { useEffect, useState } from "react";
import { getAllPokemons } from "@/services/pokemonService";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useAuthStore } from "@/stores/authStore";

export default function ProductsPage() {
  const [pokemons, setPokemons] = useState<any[]>([]);
  const addFavorite = useAuthStore((s) => s.addFavorite);

  useEffect(() => {
    getAllPokemons(40).then(setPokemons);
  }, []);

  return (
    <div>
      <h2>Pokémon</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: 12 }}>
        {pokemons.map((p: any) => (
          <Card key={p.name}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ textTransform: "capitalize" }}>{p.name}</div>
              <Button onClick={() => addFavorite(p.name)}>❤️</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
