import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'medicare_demo_cart_v1';

function readStoredCart() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], verificationItems: [] };
    const parsed = JSON.parse(raw);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      verificationItems: Array.isArray(parsed.verificationItems)
        ? parsed.verificationItems
        : [],
    };
  } catch {
    return { items: [], verificationItems: [] };
  }
}

export function CartProvider({ children }) {
  const [cartState, setCartState] = useState(readStoredCart);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cartState));
    } catch {
      // Ignore storage quota or private browsing errors cleanly.
    }
  }, [cartState]);

  const addItem = (product, quantity = 1) => {
    if (!product || product.prescriptionRequired) {
      return {
        added: false,
        reason: 'Prescription items require in-store pharmacist verification and cannot be added to OTC checkout.',
      };
    }

    setCartState((prev) => {
      const existing = prev.items.find((entry) => entry.id === product.id);
      const nextItems = existing
        ? prev.items.map((entry) =>
            entry.id === product.id
              ? { ...entry, quantity: entry.quantity + quantity }
              : entry
          )
        : [...prev.items, { ...product, quantity }];

      return { ...prev, items: nextItems };
    });

    return { added: true };
  };

  const addVerificationItem = (product) => {
    if (!product) return { added: false };

    setCartState((prev) => {
      const alreadyListed = prev.verificationItems.some(
        (entry) => entry.id === product.id
      );
      if (alreadyListed) return prev;
      return {
        ...prev,
        verificationItems: [...prev.verificationItems, product],
      };
    });

    return { added: true };
  };

  const updateQuantity = (productId, quantity) => {
    setCartState((prev) => {
      if (quantity <= 0) {
        return {
          ...prev,
          items: prev.items.filter((item) => item.id !== productId),
        };
      }
      return {
        ...prev,
        items: prev.items.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        ),
      };
    });
  };

  const removeItem = (productId) => {
    setCartState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== productId),
    }));
  };

  const removeVerificationItem = (productId) => {
    setCartState((prev) => ({
      ...prev,
      verificationItems: prev.verificationItems.filter(
        (item) => item.id !== productId
      ),
    }));
  };

  const clearOtcItems = () => {
    setCartState((prev) => ({ ...prev, items: [] }));
  };

  const clearCart = () => {
    setCartState({ items: [], verificationItems: [] });
  };

  const value = useMemo(() => {
    const { items, verificationItems } = cartState;
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) =>
        sum + (typeof item.price === 'number' ? item.price * item.quantity : 0),
      0
    );

    return {
      items,
      verificationItems,
      totalCount,
      subtotal,
      addItem,
      addVerificationItem,
      updateQuantity,
      removeItem,
      removeVerificationItem,
      clearOtcItems,
      clearCart,
    };
  }, [cartState]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
