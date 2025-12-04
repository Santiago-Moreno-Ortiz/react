// stores/authStore.ts
import { create } from "zustand";

type User = { username: string; email: string };

type AuthState = {
  user: User | null;
  favorites: string[];
  register: (u: User & { password: string }) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  addFavorite: (name: string) => void;
  removeFavorite: (name: string) => void;
};

const LS_USER_KEY = "app_user";
const LS_REG_KEY = "app_registered_user";
const LS_FAV_KEY = "app_favorites";

export const useAuthStore = create<AuthState>((set, get) => ({
  user: typeof window !== "undefined" ? JSON.parse(localStorage.getItem(LS_USER_KEY) || "null") : null,
  favorites: typeof window !== "undefined" ? JSON.parse(localStorage.getItem(LS_FAV_KEY) || "[]") : [],

  register: (u) => {
    localStorage.setItem(LS_REG_KEY, JSON.stringify(u));
  },

  login: (email, password) => {
    try {
      const reg = JSON.parse(localStorage.getItem(LS_REG_KEY) || "null");
      if (!reg) return false;
      if (reg.email === email && reg.password === password) {
        const user = { username: reg.username, email: reg.email };
        localStorage.setItem(LS_USER_KEY, JSON.stringify(user));
        set({ user });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem(LS_USER_KEY);
    set({ user: null });
  },

  addFavorite: (name) => {
    const favs = get().favorites;
    if (!favs.includes(name)) {
      const next = [...favs, name];
      localStorage.setItem(LS_FAV_KEY, JSON.stringify(next));
      set({ favorites: next });
    }
  },

  removeFavorite: (name) => {
    const favs = get().favorites.filter((f) => f !== name);
    localStorage.setItem(LS_FAV_KEY, JSON.stringify(favs));
    set({ favorites: favs });
  },
}));
