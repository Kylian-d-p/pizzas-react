import { Button } from "@/components/ui/button";
import { CartContext } from "@/contexts/cart";
import { pizzas } from "@/models/pizzas";
import { useContext } from "react";
import PizzaCard from "../partials/pizza-card";

export default function Home() {
  const cartContext = useContext(CartContext);

  if (!cartContext) return null;

  const { getQuantity } = cartContext;

  return (
    <>
      <section className="relative overflow-hidden group">
        <h1 className="absolute top-1/2 left-1/2 -translate-1/2 text-white text-shadow-lg/30 text-3xl md:text-6xl w-full px-5 text-center font-extrabold z-10">
          Bienvenue chez Pizz'Alphonse
        </h1>
        <img
          src="/assets/img/banner.png"
          alt="Bannière"
          className="w-full max-h-screen object-cover object-bottom group-hover:scale-105 transition-transform duration-700"
        />
      </section>
      <section className="flex flex-col gap-5 max-w-3xl mx-auto p-4">
        <h2 className="font-bold text-3xl gradient-text animate-pulse-grow my-5">Nos Pizzas Phares</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {pizzas.slice(0, 3).map((pizza) => {
            return <PizzaCard key={pizza.id} pizza={pizza} quantity={getQuantity(pizza.id)} />;
          })}
        </div>
        <a href="/pizzas">
          <Button variant={"secondary"} className="w-full">
            Voir toutes les pizzas
          </Button>
        </a>
      </section>
    </>
  );
}
