import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error);
        localStorage.removeItem('cart');
      }
    }
    setLoading(false);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart, loading]);

  // Add item to cart
  const addToCart = (pizza, size = 'Medium', quantity = 1) => {
    setCart((prevCart) => {
      // Find the selected size price
      const selectedSize = pizza.size.find((s) => s.name === size);
      if (!selectedSize) return prevCart;

      // Check if item already exists in cart with same size
      const existingItemIndex = prevCart.findIndex(
        (item) => item.pizza._id === pizza._id && item.size === size
      );

      let updatedCart;
      if (existingItemIndex >= 0) {
        // Update quantity if item exists
        updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
      } else {
        // Add new item to cart
        const newItem = {
          pizza: {
            _id: pizza._id,
            name: pizza.name,
            image: pizza.image,
            price: selectedSize.price,
          },
          size,
          quantity,
        };
        updatedCart = [...prevCart, newItem];
      }

      toast.success(`${quantity} ${pizza.name} (${size}) added to cart`);
      return updatedCart;
    });
  };

  // Update item quantity in cart
  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCart((prevCart) => {
      const updatedCart = [...prevCart];
      updatedCart[index].quantity = newQuantity;
      return updatedCart;
    });
  };

  // Remove item from cart
  const removeFromCart = (index) => {
    setCart((prevCart) => {
      const updatedCart = [...prevCart];
      const removedItem = updatedCart.splice(index, 1)[0];
      toast.success(`${removedItem.pizza.name} (${removedItem.size}) removed from cart`);
      return updatedCart;
    });
  };

  // Clear the entire cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  // Calculate cart total
  const getCartTotal = () => {
    return cart.reduce(
      (total, item) => total + item.pizza.price * item.quantity,
      0
    );
  };

  // Get cart item count
  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // Proceed to checkout
  const proceedToCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please log in to proceed to checkout');
      navigate('/login', { state: { from: '/checkout' } });
      return false;
    }
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return false;
    }
    navigate('/checkout');
    return true;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartCount,
        proceedToCheckout,
      }}
    >
      {!loading && children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

export default CartContext;
