import { useSyncExternalStore } from "react";

export type ToastVariant = "default" | "success" | "destructive" | "info";

export interface ToastActionConfig {
  label: string;
  onClick: () => void;
}

export interface ToastItem {
  id: string;
  title?: string;
  description: string;
  variant?: ToastVariant;
  action?: ToastActionConfig;
}

export interface CreateToastOptions {
  id?: string;
  title?: string;
  description: string;
  variant?: ToastVariant;
  action?: ToastActionConfig;
}

export type ToastInput = string | Omit<CreateToastOptions, "variant">;

type Listener = () => void;

let toastsState: ToastItem[] = [];
const listeners = new Set<Listener>();
let sequence = 0;

function emitChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ToastItem[] {
  return toastsState;
}

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  sequence += 1;
  return `toast-${Date.now()}-${sequence}`;
}

function createToast(options: CreateToastOptions): string {
  const id = options.id ?? generateId();
  const nextItem: ToastItem = {
    id,
    title: options.title,
    description: options.description,
    variant: options.variant ?? "default",
    action: options.action,
  };

  const existingIndex = toastsState.findIndex((item) => item.id === id);
  if (existingIndex >= 0) {
    toastsState = toastsState.map((item, idx) => (idx === existingIndex ? nextItem : item));
  } else {
    toastsState = [...toastsState, nextItem];
  }

  emitChange();
  return id;
}

function deleteToast(id?: string): void {
  if (id === undefined) {
    if (toastsState.length === 0) {
      return;
    }
    toastsState = [];
    emitChange();
    return;
  }

  const next = toastsState.filter((item) => item.id !== id);
  if (next.length === toastsState.length) {
    return;
  }
  toastsState = next;
  emitChange();
}

function createVariantToast(
  variant: ToastVariant,
  input: ToastInput,
  title?: string,
): string {
  if (typeof input === "string") {
    return createToast({ title, description: input, variant });
  }
  return createToast({ ...input, variant });
}

export function useToast(): { toasts: ToastItem[]; dismiss: (id: string) => void } {
  const toasts = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    toasts,
    dismiss: (id: string) => deleteToast(id),
  };
}

export const toast = {
  create: createToast,
  delete: deleteToast,
  success: (input: ToastInput, title?: string): string =>
    createVariantToast("success", input, title),
  error: (input: ToastInput, title?: string): string =>
    createVariantToast("destructive", input, title),
  info: (input: ToastInput, title?: string): string =>
    createVariantToast("info", input, title),
};
