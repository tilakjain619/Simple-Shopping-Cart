import React, { createContext, useReducer, useEffect } from 'react';

export const CartContext = createContext({
  cartItems: [],
  addItem: (item) => {},
  removeItem: (id) => {},
  decreaseItem: (id) => {},
  clearCart: () => {}
});

// Function for managing the cart logic
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItemIndex = state.findIndex(item => item.id === action.payload.id);
      if (existingItemIndex > -1) {
        return state.map((item, index) => 
          index === existingItemIndex 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        return [...state, { ...action.payload, quantity: 1 }];
      }
      
    case 'DECREASE_ITEM':
      const decreaseTargetIndex = state.findIndex(item => item.id === action.payload);
      if (decreaseTargetIndex === -1) return state; // we ensure if item exists

      const decreaseTargetItem = state[decreaseTargetIndex];

      if (decreaseTargetItem.quantity === 1) {
        // If quantity is 1, remove the item entirely
        return state.filter(item => item.id !== action.payload);
      } else {
        // If quantity is more than 1, just decrease the quantity
        return state.map((item, index) => 
          index === decreaseTargetIndex 
            ? { ...item, quantity: item.quantity - 1 } 
            : item
        );
      }

    case 'REMOVE_ITEM':
      // handle full removal
      return state.filter(item => item.id !== action.payload);
    
      case 'CLEAR_CART':
        return [];

    default:
      return state;
  }
};

// Functions for storing and managing cart items in Local storage
const CART_STORAGE_KEY = 'ecommerce-cart-items';

const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Error loading cart from localStorage:', error);
    return [];
  }
};

const saveCartToStorage = (cartItems) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

// here we create the Provider component
export const CartProvider = ({ children }) => {
  const [cartItems, dispatch] = useReducer(cartReducer, [], loadCartFromStorage);

  // Save cart to localStorage whenever cartItems changes
  useEffect(() => {
    saveCartToStorage(cartItems);
  }, [cartItems]);

  const addItemHandler = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const removeItemHandler = (id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const decreaseItemHandler = (id) => {
    dispatch({ type: 'DECREASE_ITEM', payload: id });
  };

  const clearCartHandler = () => {
    dispatch({ type: 'CLEAR_CART' });
  }

  const contextValue = {
    cartItems: cartItems,
    addItem: addItemHandler,
    removeItem: removeItemHandler,
    decreaseItem: decreaseItemHandler,
    clearCart: clearCartHandler
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};