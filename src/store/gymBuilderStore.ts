import { create } from "zustand";

export interface DroppedItem {
  id: string;
  title: string;
  type: string;
  position: [number, number];
}

interface GymBuilderState {
  objects: DroppedItem[];
  addObject: (obj: DroppedItem) => void;
  clearObjects: () => void;
}

export const useGymBuilder = create<GymBuilderState>((set) => ({
  objects: [],
  addObject: (obj) => set((state) => ({ objects: [...state.objects, obj] })),
  clearObjects: () => set({ objects: [] }),
}));
