import { create } from 'zustand';

interface UIState {
    sidebarCollapsed: boolean;
    sidebarMobileOpen: boolean;
    activeModule: string | null;
    toggleSidebar: () => void;
    setSidebarCollapsed: (collapsed: boolean) => void;
    toggleMobileSidebar: () => void;
    setActiveModule: (module: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
    sidebarCollapsed: false,
    sidebarMobileOpen: false,
    activeModule: null,
    toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
    setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
    toggleMobileSidebar: () => set((state) => ({ sidebarMobileOpen: !state.sidebarMobileOpen })),
    setActiveModule: (module) => set({ activeModule: module }),
}));
