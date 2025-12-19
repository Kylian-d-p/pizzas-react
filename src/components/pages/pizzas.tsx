import { CartContext } from "@/contexts/cart";
import { pizzas } from "@/models/pizzas";
import { useContext } from "react";
import PizzaCard from "../partials/pizza-card";

export default function Pizzas() {
  const cartContext = useContext(CartContext);

  if (!cartContext) return null;

  const { getQuantity } = cartContext;

  return (
    <section className="flex flex-col gap-5 max-w-3xl mx-auto p-4">
      <h2 className="font-bold text-3xl gradient-text my-5">Nos pizzas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {pizzas.map((pizza) => {
          return <PizzaCard key={pizza.id} pizza={pizza} quantity={getQuantity(pizza.id)} />;
        })}
      </div>
    </section>
  );
}
