import { create } from "zustand";

export const useProductStore = create((set) => ({
  data: null,
  isLoading: false,
  getProduct() {},
}));
