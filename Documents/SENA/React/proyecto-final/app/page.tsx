"use client";

import { useEffect, useState } from "react";
import { getAllPokemons } from "@/services/pokemonService";
import PokemonCard from "@/components/PokemonCard";

export default function ProductsPage() {
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAllPokemons(30).then((data) => setPokemons(data));
  }, []);

  // ✅ FILTRO POR NOMBRE
  const filteredPokemons = pokemons.filter((pokemon: any) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-extrabold mb-2">
        Pokémon
      </h1>

      <p className="mb-6 text-gray-600">
        Consumo de PokéAPI + gestión local de sesión y favoritos.
      </p>

      {/* 🔍 BUSCADOR */}
      <input
        type="text"
        placeholder="Buscar Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/2 mb-10 p-3 border border-gray-400 rounded-xl outline-none"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {filteredPokemons.map((pokemon: any) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      {/* 🚫 SIN RESULTADOS */}
      {filteredPokemons.length === 0 && (
        <p className="text-center text-gray-500 mt-10 text-lg">
          No se encontró ningún Pokémon
        </p>
      )}

    </div>
  );
}
