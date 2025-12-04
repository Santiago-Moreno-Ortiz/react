import fs from "fs-extra";

const PATH = "./backend/data/favorites.json";

export async function getFavorites(req, res) {
  const { email } = req.params;
  const data = await fs.readJSON(PATH);

  res.json(data[email] || []);
}

export async function addFavorite(req, res) {
  const { email, pokemon } = req.body;

  const data = await fs.readJSON(PATH);

  if (!data[email]) data[email] = [];

  if (!data[email].includes(pokemon)) data[email].push(pokemon);

  await fs.writeJSON(PATH, data, { spaces: 2 });

  res.json({ message: "Agregado" });
}

export async function removeFavorite(req, res) {
  const { email, pokemon } = req.body;

  const data = await fs.readJSON(PATH);

  if (data[email])
    data[email] = data[email].filter((p) => p !== pokemon);

  await fs.writeJSON(PATH, data, { spaces: 2 });

  res.json({ message: "Eliminado" });
}
