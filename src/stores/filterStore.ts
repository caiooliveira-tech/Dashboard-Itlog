import { create } from 'zustand';

interface FilterState {
    activeFilters: Record<string, Record<string, unknown>>;
    setFilter: (reportId: string, filterId: string, value: unknown) => void;
    setFilters: (reportId: string, filters: Record<string, unknown>) => void;
    clearFilters: (reportId: string) => void;
    getFilters: (reportId: string) => Record<string, unknown>;
}

export const useFilterStore = create<FilterState>((set, get) => ({
    activeFilters: {},
    setFilter: (reportId, filterId, value) =>
        set((state) => ({
            activeFilters: {
                ...state.activeFilters,
                [reportId]: {
                    ...state.activeFilters[reportId],
                    [filterId]: value,
                },
            },
        })),
    setFilters: (reportId, filters) =>
        set((state) => ({
            activeFilters: {
                ...state.activeFilters,
                [reportId]: filters,
            },
        })),
    clearFilters: (reportId) =>
        set((state) => ({
            activeFilters: {
                ...state.activeFilters,
                [reportId]: {},
            },
        })),
    getFilters: (reportId) => get().activeFilters[reportId] || {},
}));
