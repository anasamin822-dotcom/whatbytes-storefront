"use client";

import { useSyncExternalStore } from "react";
import { getProduct, products } from "./products";

export type CartLine = {
  id: string;
  quantity: number;
};

const STORAGE_KEY = "whatbytes-cart";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function readStoredCart(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.flatMap((line) => {
      if (typeof line !== "object" || line === null) return [];
      const { id, quantity } = line as Partial<CartLine>;
      if (typeof id !== "string" || !getProduct(id)) return [];
      if (typeof quantity !== "number" || quantity < 1) return [];
      return [{ id, quantity: Math.min(99, Math.floor(quantity)) }];
    });
  } catch {
    return [];
  }
}

function commit(next: CartLine[]) {
  lines = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage can be full or blocked; the cart still works for this page view
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (!loaded) {
    loaded = true;
    lines = readStoredCart();
    listener();
  }

  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getLines() {
  return lines;
}

function getServerLines() {
  return EMPTY;
}

function getReady() {
  return loaded;
}

function getServerReady() {
  return false;
}

export function useCart() {
  const current = useSyncExternalStore(subscribe, getLines, getServerLines);
  const ready = useSyncExternalStore(subscribe, getReady, getServerReady);

  const itemCount = current.reduce((total, line) => total + line.quantity, 0);
  const subtotal = current.reduce((total, line) => {
    const product = products.find((item) => item.id === line.id);
    return product ? total + product.price * line.quantity : total;
  }, 0);

  return {
    ready,
    lines: current,
    itemCount,
    subtotal,
    add(id: string, quantity = 1) {
      const existing = lines.find((line) => line.id === id);

      if (!existing) {
        commit([...lines, { id, quantity }]);
        return;
      }

      commit(
        lines.map((line) =>
          line.id === id ? { ...line, quantity: Math.min(99, line.quantity + quantity) } : line,
        ),
      );
    },
    setQuantity(id: string, quantity: number) {
      if (quantity < 1) {
        commit(lines.filter((line) => line.id !== id));
        return;
      }

      commit(
        lines.map((line) => (line.id === id ? { ...line, quantity: Math.min(99, quantity) } : line)),
      );
    },
    remove(id: string) {
      commit(lines.filter((line) => line.id !== id));
    },
  };
}
