import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([
    { id: 1, name: 'ZERRA 250ml', size: '250ml', pricePerBottle: 5, pricePerPetty: 100, bottlesPerPetty: 24, stock: 500, image: '/bottle.png' },
    { id: 2, name: 'ZERRA 500ml', size: '500ml', pricePerBottle: 10, pricePerPetty: 200, bottlesPerPetty: 24, stock: 400, image: '/bottle.png' },
    { id: 3, name: 'ZERRA 1L', size: '1L', pricePerBottle: 20, pricePerPetty: 220, bottlesPerPetty: 12, stock: 300, image: '/bottle.png' },
    { id: 4, name: 'ZERRA 2L', size: '2L', pricePerBottle: 35, pricePerPetty: 300, bottlesPerPetty: 9, stock: 150, image: '/bottle.png' },
  ]);

  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product, type, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.type === type);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id && item.type === type 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, type, quantity }];
    });
  };

  const removeFromCart = (productId, type) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.type === type)));
  };

  const updateStock = (productId, newStock) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, stock: newStock } : p));
  };

  return (
    <AppContext.Provider value={{ products, cart, addToCart, removeFromCart, updateStock, searchQuery, setSearchQuery }}>
      {children}
    </AppContext.Provider>
  );
};
