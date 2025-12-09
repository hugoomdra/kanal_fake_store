"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Product, Variant } from "./data";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: Variant;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, variant?: Variant) => void;
  removeItem: (productId: string, variantValue?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantValue?: string) => void;
  clearCart: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  totalItems: number;
  totalPrice: number;
  mounted: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const addItem = useCallback(
    (product: Product, quantity: number = 1, variant?: Variant) => {
      setItems((currentItems) => {
        const existingItemIndex = currentItems.findIndex(
          (item) =>
            item.product.id === product.id &&
            item.selectedVariant?.value === variant?.value
        );

        if (existingItemIndex > -1) {
          const newItems = [...currentItems];
          newItems[existingItemIndex].quantity += quantity;
          return newItems;
        }

        return [...currentItems, { product, quantity, selectedVariant: variant }];
      });
      setIsOpen(true);
    },
    []
  );

  const removeItem = useCallback((productId: string, variantValue?: string) => {
    setItems((currentItems) =>
      currentItems.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedVariant?.value === variantValue
          )
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, variantValue?: string) => {
      if (quantity <= 0) {
        removeItem(productId, variantValue);
        return;
      }

      setItems((currentItems) =>
        currentItems.map((item) =>
          item.product.id === productId &&
          item.selectedVariant?.value === variantValue
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce((sum, item) => {
    const variantModifier = item.selectedVariant?.priceModifier || 0;
    return sum + (item.product.price + variantModifier) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isOpen,
        setIsOpen,
        totalItems,
        totalPrice,
        mounted,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
