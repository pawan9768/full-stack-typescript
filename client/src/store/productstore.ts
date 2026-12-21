import { create } from "zustand";
import type { ProductStore } from "../types/product.types.js";

export const useProductStore = create<ProductStore>()((set) => ({
  products: [],
  setProduct: (products) => set({ products }),

  pagination: {
    currentPage: 0,
    totalPages: 0,
    totalProducts: 0,
    limit: 0,
  },
  setPagination: (pagination) => set({ pagination }),
}));
