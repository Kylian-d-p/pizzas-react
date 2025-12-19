import { CartContext } from "@/contexts/cart";
import { pizzas } from "@/models/pizzas";
import { ChevronLeft, MinusIcon, PlusIcon, ShoppingCartIcon } from "lucide-react";
import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "../ui/button";

export default function PizzaDetail() {
  const { id } = useParams<{ id: string }>();
  const cartContext = useContext(CartContext);

  if (!cartContext) return null;

  const { addToCart, removeFromCart, editQuantity, getQuantity } = cartContext;

  const pizza = pizzas.find((p) => p.id === id);

  if (!pizza) {
    return (
      <section className="flex flex-col gap-5 max-w-3xl mx-auto p-4 min-h-screen">
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <h2 className="font-bold text-3xl gradient-text">Pizza non trouvée 🍕</h2>
          <p className="text-muted-foreground">Cette pizza n'existe pas dans notre menu.</p>
          <Link to="/pizzas">
            <Button>Retour aux pizzas</Button>
          </Link>
        </div>
      </section>
    );
  }

  const quantity = getQuantity(pizza.id);

  return (
    <section className="flex flex-col gap-8 max-w-5xl mx-auto p-4 py-10">
      <Link to="/pizzas" className="text-primary flex items-center gap-2 hover:underline">
        <ChevronLeft /> Retour aux pizzas
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <img src={pizza.img} alt={pizza.name} className="w-full rounded-lg shadow-2xl" />
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="font-bold text-4xl gradient-text mb-3">{pizza.name}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{pizza.description}</p>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-extrabold text-4xl text-primary">{pizza.price.toFixed(2)} €</span>
            <span className="text-muted-foreground">TTC</span>
          </div>
          <div className="flex flex-col gap-4 p-6 bg-secondary rounded-lg">
            <div className="flex items-center gap-3">
              {quantity > 0 && (
                <Button
                  variant="outline"
                  size="lg"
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
              )}

              <Button onClick={() => addToCart(pizza.id)} className="flex-1 hover:shadow-lg transition-all" size="lg">
                {quantity ? <PlusIcon /> : <ShoppingCartIcon />}
                Ajouter {quantity ? `(${quantity})` : "au panier"}
              </Button>
            </div>

            {quantity > 0 && (
              <div className="text-center text-sm text-muted-foreground">
                {quantity} {quantity > 1 ? "pizzas" : "pizza"} dans votre panier
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground border-t pt-6">
            <div className="flex items-center gap-2">
              <span className="font-semibold">🕐 Temps de préparation:</span>
              <span>{pizza.details.preparationTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">🍕 Taille:</span>
              <span>{pizza.details.size}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">🔥 Cuisson:</span>
              <span>{pizza.details.cookingType}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
