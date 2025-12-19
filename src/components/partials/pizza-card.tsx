import { CartContext } from "@/contexts/cart";
import { MinusIcon, PlusIcon, ShoppingCartIcon } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

export default function PizzaCard(props: { pizza: { id: string; img: string; name: string; description: string; price: number }; quantity: number }) {
  const { addToCart, removeFromCart, editQuantity } = useContext(CartContext)!;
  const { pizza, quantity } = props;
  return (
    <div
      key={pizza.id}
      className="flex flex-col justify-between bg-secondary/30 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
    >
      <div className="flex flex-col overflow-hidden">
        <Link to={`/pizza/${pizza.id}`}>
          <img
            src={pizza.img}
            alt={pizza.name}
            className="rounded-lg shadow-2xl group-hover:scale-110 group-hover:rotate-3 group-hover:rounded-none transition-all duration-500 cursor-pointer"
          />
        </Link>
        <div className="flex flex-col gap-2 p-4">
          <Link to={`/pizza/${pizza.id}`}>
            <h3 className="font-semibold text-2xl group-hover:text-primary transition-colors duration-300 cursor-pointer hover:underline">
              {pizza.name}
            </h3>
          </Link>
          <p>{pizza.description}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <p className="font-extrabold text-xl">{pizza.price.toFixed(2)} €</p>
        <div className="flex items-center gap-2">
          {quantity ? (
            <Button
              variant={"outline"}
              className="transition-all"
              onClick={() => {
                if (quantity > 1) {
                  editQuantity(pizza.id, quantity - 1);
                } else {
                  removeFromCart(pizza.id);
                }
              }}
            >
              <MinusIcon />
            </Button>
          ) : null}
          <Button onClick={() => addToCart(pizza.id)} className="flex-1 hover:shadow-lg transition-all">
            {quantity ? <PlusIcon /> : <ShoppingCartIcon />}
            Ajouter
            {quantity ? ` (${quantity})` : " au panier"}
          </Button>
        </div>
        <a href={`/pizza/${pizza.id}`}>
          <Button variant={"secondary"} className="w-full">Voir détails</Button>
        </a>
      </div>
    </div>
  );
}
