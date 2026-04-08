import { create } from "zustand";

interface AuthStoreState {
  token: string | null;
}

export const useAuthStore = create<AuthStoreState>(() => ({ token: null }));
