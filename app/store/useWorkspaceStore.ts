import { create } from "zustand";
import { PlacedItem, Category } from "../types";

interface WorkspaceState {
  // Catalog
  activeCategory: Category;
  setActiveCategory: (category: Category) => void;

  // Canvas
  placedItems: PlacedItem[];
  selectedItemId: string | null;
  addItem: (item: Omit<PlacedItem, "instanceId" | "x" | "y">) => void;
  removeItem: (instanceId: string) => void;
  updateItemPosition: (instanceId: string, x: number, y: number) => void;
  selectItem: (instanceId: string | null) => void;
  clearWorkspace: () => void;

  // Rent modal
  isRentModalOpen: boolean;
  setRentModalOpen: (open: boolean) => void;

  // Expanded zone
  expandedZone: string | null;
  setExpandedZone: (zoneId: string | null) => void;
}

let counter = 0;

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  // Catalog
  activeCategory: "chairs",
  setActiveCategory: (category) => set({ activeCategory: category }),

  // Canvas
  placedItems: [],
  selectedItemId: null,

  addItem: (item) => {
    const instanceId = `${item.itemId}-${Date.now()}-${counter++}`;
    // Place at a semi-random position within the canvas
    const baseX = 150 + Math.random() * 300;
    const baseY = 100 + Math.random() * 200;
    set((state) => ({
      placedItems: [
        ...state.placedItems,
        {
          ...item,
          instanceId,
          x: baseX,
          y: baseY,
        },
      ],
    }));
  },

  removeItem: (instanceId) =>
    set((state) => ({
      placedItems: state.placedItems.filter((i) => i.instanceId !== instanceId),
      selectedItemId:
        state.selectedItemId === instanceId ? null : state.selectedItemId,
    })),

  updateItemPosition: (instanceId, x, y) =>
    set((state) => ({
      placedItems: state.placedItems.map((item) =>
        item.instanceId === instanceId ? { ...item, x, y } : item
      ),
    })),

  selectItem: (instanceId) => set({ selectedItemId: instanceId }),

  clearWorkspace: () => set({ placedItems: [], selectedItemId: null }),

  // Rent modal
  isRentModalOpen: false,
  setRentModalOpen: (open) => set({ isRentModalOpen: open }),

  // Zones
  expandedZone: null,
  setExpandedZone: (zoneId) =>
    set((state) => ({
      expandedZone: state.expandedZone === zoneId ? null : zoneId,
    })),
}));
