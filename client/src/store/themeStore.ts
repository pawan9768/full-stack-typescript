import { create } from "zustand";
import { persist } from "zustand/middleware";


interface Theme {
  theme: string;
  setTheme: (value: string) => void;
  toggleTheme: () => void;
}
export const useTheme = create<Theme>()(
  persist(
    (set) => ({
      theme:"light",
      setTheme: (newTheme) => set({
        theme: newTheme
      }),
      toggleTheme: () => set((state) => ({
        theme: state.theme === "light" ? "dark" : "light"
      }))
    }),
    {
      name:"theme-storage"
    }
  )
)
