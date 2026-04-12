import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Event } from '../types/event';

interface CartItem {
  event: Event;
  quantity: number;
}

interface PurchasedTicket {
  event: Event;
  code: string;
}

interface CartContextType {
  items: CartItem[];
  purchasedTickets: PurchasedTicket[];
  addToCart: (event: Event) => void;
  removeFromCart: (eventId: string) => void;
  purchaseCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [purchasedTickets, setPurchasedTickets] = useState<PurchasedTicket[]>([]);

  const addToCart = (event: Event) => {
    setItems(prev => {
      const existing = prev.find(item => item.event.id === event.id);
      if (existing) {
        return prev.map(item =>
          item.event.id === event.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { event, quantity: 1 }];
    });
  };

  const removeFromCart = (eventId: string) => {
    setItems(prev => prev.filter(item => item.event.id !== eventId));
  };

  const getTotal = () => {
    return items.reduce((total, item) => {
      const price = parseFloat(item.event.preco.replace('R$ ', '').replace(',', '.'));
      return total + (price * item.quantity);
    }, 0);
  };

  const getItemCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  const generateTicketCode = (eventId: string) => {
    const random = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(2, 6);
    const digits = Math.floor(1000 + Math.random() * 9000).toString();
    return `TKT-2026-${eventId}-${random}${digits}`;
  };

  const purchaseCart = () => {
    if (items.length === 0) return;

    const newTickets = items.flatMap((item) =>
      Array.from({ length: item.quantity }, () => ({
        event: item.event,
        code: generateTicketCode(item.event.id),
      }))
    );

    setPurchasedTickets((prev) => [...prev, ...newTickets]);
    setItems([]);
  };

  return (
    <CartContext.Provider value={{ items, purchasedTickets, addToCart, removeFromCart, purchaseCart, getTotal, getItemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};