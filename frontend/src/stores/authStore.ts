import { create } from "zustand";

export type AuthUser = {
    accountId: string;
    userId: string;
    accountName: string;
    permissionId: number | null;
};

type AuthState = {
    user: AuthUser | null;
    setUser: (user: AuthUser | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    setUser: (user) => set({ user }),
}));