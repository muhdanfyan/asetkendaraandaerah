import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ThemeMode = 'light' | 'dark';

interface ThemeStore {
    mode: ThemeMode;
    sidebarCollapsed: boolean;
    toggleMode: () => void;
    setMode: (mode: ThemeMode) => void;
    toggleSidebar: () => void;
    setSidebarCollapsed: (collapsed: boolean) => void;
}

export const useThemeStore = create<ThemeStore>()(
    persist(
        (set) => ({
            mode: 'light',
            sidebarCollapsed: false,

            toggleMode: () => {
                set((state) => {
                    const newMode = state.mode === 'light' ? 'dark' : 'light';
                    document.documentElement.setAttribute('data-theme', newMode);
                    return { mode: newMode };
                });
            },

            setMode: (mode) => {
                document.documentElement.setAttribute('data-theme', mode);
                set({ mode });
            },

            toggleSidebar: () => {
                set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
            },

            setSidebarCollapsed: (collapsed) => {
                set({ sidebarCollapsed: collapsed });
            },
        }),
        {
            name: 'simaka-theme',
            onRehydrateStorage: () => (state) => {
                // Apply theme on rehydration
                if (state) {
                    document.documentElement.setAttribute('data-theme', state.mode);
                }
            },
        }
    )
);
