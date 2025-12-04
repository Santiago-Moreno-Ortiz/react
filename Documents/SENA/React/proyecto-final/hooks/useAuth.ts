// hooks/useAuth.ts
import { useAuthStore } from "@/stores/authStore";

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const login = useAuthStore((s) => s.login);
  const logout = useAuthStore((s) => s.logout);
  const register = useAuthStore((s) => s.register);
  const addFavorite = useAuthStore((s) => s.addFavorite);
  return { user, login, logout, register, addFavorite };
}
