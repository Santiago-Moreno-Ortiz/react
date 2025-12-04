import axios from "@/lib/axios";

export async function getAllPokemons(limit = 30) {
  try {
    const res = await axios.get(`/pokemon?limit=${limit}`);
    const basicList = res.data.results;

    const detailedData = await Promise.all(
      basicList.map(async (pokemon: any) => {
        const detail = await fetch(pokemon.url);
        return await detail.json();
      })
    );

    return detailedData;

  } catch {
    const r = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
    const data = await r.json();

    const detailedData = await Promise.all(
      data.results.map(async (pokemon: any) => {
        const detail = await fetch(pokemon.url);
        return await detail.json();
      })
    );

    return detailedData;
  }
}
