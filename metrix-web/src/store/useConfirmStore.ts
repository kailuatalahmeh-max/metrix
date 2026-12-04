import { create } from "zustand";

export type ConfirmOptions = {
  title: string;
  message: string;
  confirmText: string;
  danger?: boolean; // red button, for actions like delete
};

type ConfirmStore = {
  options: ConfirmOptions | null;
  resolve: ((answer: boolean) => void) | null;
  open: (options: ConfirmOptions) => Promise<boolean>;
  close: (answer: boolean) => void;
};

export const useConfirmStore = create<ConfirmStore>((set, get) => ({
  options: null,
  resolve: null,

  open: (options) => {
    // If another modal is still open, answer it with "no" first.
    get().resolve?.(false);

    return new Promise<boolean>((resolve) => {
      set({ options, resolve });
    });
  },

  close: (answer) => {
    get().resolve?.(answer);
    set({ options: null, resolve: null });
  },
}));

// Use it like window.confirm, but with await:
//   if (!(await confirm({ title, message, confirmText }))) return;
export const confirm = (options: ConfirmOptions) =>
  useConfirmStore.getState().open(options);
