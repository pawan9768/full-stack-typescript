import { create } from "zustand";
interface UseCounterStore{
  count:number;
  increaseCount: () =>  void;
  decreaseCount: () => void;
  reset: () => void;
}


export const useCounterStore = create<UseCounterStore>((set) => ({
  count: 0,
  increaseCount: () =>
    set((state) => ({
      count: state.count + 1,
    })),

  decreaseCount: () =>
    set((state) => ({
      count: state.count - 1,
    })),
  // to get access of all state we can use the () => () so we can access all the var and func using state.any_thing
  //if we dont use state we can also directly access by there name
  reset: () => set({ count: 0 }),
}));
