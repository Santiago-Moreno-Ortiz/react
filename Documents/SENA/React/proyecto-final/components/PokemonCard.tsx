"use client";

type Props = {
  pokemon: any;
};

const typeColors: Record<string, string> = {
  grass: "bg-green-500",
  fire: "bg-red-500",
  water: "bg-blue-500",
  electric: "bg-yellow-400",
  poison: "bg-purple-500",
  bug: "bg-lime-600",
  normal: "bg-gray-400",
  flying: "bg-indigo-400",
  ground: "bg-amber-600",
  fairy: "bg-pink-400",
  fighting: "bg-orange-700",
  psychic: "bg-pink-600",
  rock: "bg-stone-600",
  ghost: "bg-violet-700",
  ice: "bg-cyan-400",
  dragon: "bg-indigo-700",
  steel: "bg-gray-600",
  dark: "bg-neutral-800",
};

export default function PokemonCard({ pokemon }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col items-center hover:scale-105 transition-transform duration-200">

      <img
        src={
          pokemon.sprites.other["official-artwork"].front_default ||
          pokemon.sprites.front_default
        }
        alt={pokemon.name}
        className="w-28 h-28"
      />

      <h2 className="capitalize font-bold text-lg mt-2">
        {pokemon.name}
      </h2>

      <div className="flex gap-2 mt-2">
        {pokemon.types.map((t: any) => (
          <span
            key={t.type.name}
            className={`text-white text-xs px-3 py-1 rounded-full ${
              typeColors[t.type.name] || "bg-gray-400"
            }`}
          >
            {t.type.name}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-4 mt-4 text-sm w-full">
        {pokemon.stats.slice(0, 4).map((stat: any) => (
          <p key={stat.stat.name}>
            <span className="font-semibold">
              {stat.stat.name}:
            </span>{" "}
            {stat.base_stat}
          </p>
        ))}
      </div>

      <button className="mt-4 bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600 transition">
        ❤️ Favorito
      </button>
    </div>
  );
}
