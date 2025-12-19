import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/layout/footer";
import Header from "./components/layout/header";
import CartPage from "./components/pages/cart";
import Home from "./components/pages/home";
import NotFound from "./components/pages/not-found";
import PizzaDetail from "./components/pages/pizza-detail";
import Pizzas from "./components/pages/pizzas";
import { Toaster } from "./components/ui/sonner";
import { CartContext } from "./contexts/cart";

export default function App() {
  const [cart, setCart] = useState<{ id: string; quantity: number }[]>([]);
  const { pathname } = useLocation();

  const addToCart = (id: string, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === id);
      if (existingItem) {
        return prevCart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + quantity } : item));
      }
      return [...prevCart, { id, quantity }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const editQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) => prevCart.map((item) => (item.id === id ? { ...item, quantity } : item)));
  };

  const getQuantity = (id: string) => {
    const item = cart.find((item) => item.id === id);
    return item ? item.quantity : 0;
  };

  const emptyCart = () => {
    setCart([]);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <CartContext value={{ cart, addToCart, removeFromCart, editQuantity, getQuantity, emptyCart }}>
      <Header />
      <Toaster />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pizzas" element={<Pizzas />} />
          <Route path="/pizza/:id" element={<PizzaDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </CartContext>
  );
}
