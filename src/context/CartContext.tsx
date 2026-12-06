"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  isPriceConfigured,
  Product,
  SOLEFRESH_CONFIG,
} from "@/config/solefresh";

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface HydratedCartItem {
  product: Product;
  quantity: number;
  lineTotal: number | null;
}

interface CartContextValue {
  items: HydratedCartItem[];
  totalCount: number;
  subtotal: number | null;
  hasUnpricedItems: boolean;
  isDrawerOpen: boolean;
  isHydrated: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (productId: string, quantity?: number, openCart?: boolean) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "solefresh_cart_v1";
const EMPTY_CART: CartItem[] = [];
const listeners = new Set<() => void>();
let cachedRawString: string | null | undefined;
let cachedParsed: CartItem[] = EMPTY_CART;

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribeCart(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedRawString = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRawString) {
      return cachedParsed;
    }
    cachedRawString = raw;
    if (!raw) {
      cachedParsed = EMPTY_CART;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as CartItem[];
    if (Array.isArray(parsed)) {
      cachedParsed = parsed.filter(
        (item) =>
          item &&
          typeof item.productId === "string" &&
          typeof item.quantity === "number" &&
          item.quantity > 0 &&
          SOLEFRESH_CONFIG.products.some((p) => p.id === item.productId)
      );
      return cachedParsed;
    }
  } catch {
    // Ignore corrupted localStorage
  }
  cachedParsed = EMPTY_CART;
  return cachedParsed;
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function writeCart(items: CartItem[]) {
  try {
    const serialized = JSON.stringify(items);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRawString = serialized;
    cachedParsed = items;
  } catch {
    cachedParsed = items;
  }
  emitChange();
}

const subscribeHydrated = () => () => {};
const getClientHydrated = () => true;
const getServerHydrated = () => false;

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const rawItems = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydrated,
    getClientHydrated,
    getServerHydrated
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(
    () => setIsDrawerOpen((prev) => !prev),
    []
  );

  const addItem = useCallback(
    (productId: string, quantity = 1, openCart = true) => {
      const safeQty = Math.max(1, Math.min(99, Math.floor(quantity)));
      const current = getCartSnapshot();
      const existing = current.find((i) => i.productId === productId);
      const next = existing
        ? current.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(99, i.quantity + safeQty) }
              : i
          )
        : [...current, { productId, quantity: safeQty }];
      writeCart(next);
      if (openCart) {
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    const current = getCartSnapshot();
    writeCart(current.filter((i) => i.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = getCartSnapshot();
    if (quantity <= 0) {
      writeCart(current.filter((i) => i.productId !== productId));
      return;
    }
    const safeQty = Math.min(99, Math.floor(quantity));
    writeCart(
      current.map((i) =>
        i.productId === productId ? { ...i, quantity: safeQty } : i
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    writeCart(EMPTY_CART);
  }, []);

  const items = useMemo<HydratedCartItem[]>(() => {
    return rawItems
      .map((raw) => {
        const product = SOLEFRESH_CONFIG.products.find(
          (p) => p.id === raw.productId
        );
        if (!product) return null;
        const lineTotal = isPriceConfigured(product.price)
          ? product.price * raw.quantity
          : null;
        return {
          product,
          quantity: raw.quantity,
          lineTotal,
        };
      })
      .filter((x): x is HydratedCartItem => x !== null);
  }, [rawItems]);

  const totalCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const hasUnpricedItems = useMemo(
    () => items.some((item) => item.lineTotal === null),
    [items]
  );

  const subtotal = useMemo(() => {
    if (items.length === 0) return 0;
    if (hasUnpricedItems) return null;
    return items.reduce((acc, item) => acc + (item.lineTotal ?? 0), 0);
  }, [items, hasUnpricedItems]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      subtotal,
      hasUnpricedItems,
      isDrawerOpen,
      isHydrated,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      totalCount,
      subtotal,
      hasUnpricedItems,
      isDrawerOpen,
      isHydrated,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
