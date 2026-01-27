import React, { createContext, useContext, useState, useCallback } from 'react';
import { Painting, CartItem } from '@/types';
import { toast } from 'sonner';

interface CartContextType {
  items: CartItem[];
  addToCart: (painting: Painting) => void;
  removeFromCart: (paintingId: string) => void;
  clearCart: () => void;
  isInCart: (paintingId: string) => boolean;
  totalAmount: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((painting: Painting) => {
    setItems(prev => {
      if (prev.some(item => item.painting.id === painting.id)) {
        toast.info('This painting is already in your basket');
        return prev;
      }
      toast.success(`"${painting.title}" added to basket`);
      return [...prev, { painting }];
    });
  }, []);

  const removeFromCart = useCallback((paintingId: string) => {
    setItems(prev => {
      const item = prev.find(i => i.painting.id === paintingId);
      if (item) {
        toast.success(`"${item.painting.title}" removed from basket`);
      }
      return prev.filter(item => item.painting.id !== paintingId);
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const isInCart = useCallback((paintingId: string) => {
    return items.some(item => item.painting.id === paintingId);
  }, [items]);

  const totalAmount = items.reduce((sum, item) => sum + item.painting.price, 0);
  const itemCount = items.length;

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      clearCart,
      isInCart,
      totalAmount,
      itemCount,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
