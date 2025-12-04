import axios from "../lib/axios";

export const getFavorites = async (email: string) => {
  const res = await axios.get(`/favorites/${email}`);
  return res.data;
};

export const addFavorite = async (email: string, pokemon: string) => {
  const res = await axios.post(`/favorites/add`, { email, pokemon });
  return res.data;
};

export const removeFavorite = async (email: string, pokemon: string) => {
  const res = await axios.post(`/favorites/remove`, { email, pokemon });
  return res.data;
};

