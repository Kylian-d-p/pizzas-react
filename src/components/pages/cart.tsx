import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CartContext } from "@/contexts/cart";
import { pizzas } from "@/models/pizzas";
import { MinusIcon, PlusIcon, TrashIcon } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function CartPage() {
  const cartContext = useContext(CartContext);
  const navigate = useNavigate();

  if (!cartContext) return null;

  const { cart, emptyCart, removeFromCart, editQuantity } = cartContext;

  return (
    <section className="flex flex-col gap-5 max-w-3xl mx-auto p-4">
      <h2 className="font-bold text-3xl my-5">Mon panier</h2>

      {cart.length === 0 ? (
        <div className="flex flex-col gap-4 items-center justify-center py-20">
          <img src="/assets/img/panier-vide.png" alt="Panier vide" className="size-60 rounded-lg shadow-lg animate-wobble" />
          <p className="text-xl text-muted-foreground">Votre panier est vide.</p>
          <a href="/pizzas">
            <Button>Découvrir nos pizzas</Button>
          </a>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="bg-secondary/50 rounded-lg shadow-lg p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Image</TableHead>
                  <TableHead className="w-40">Quantité</TableHead>
                  <TableHead>Nom</TableHead>
                  <TableHead className="w-32 text-right">Prix total</TableHead>
                  <TableHead className="w-16"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cart.map(({ id, quantity }) => {
                  const pizza = pizzas.find((pizza) => pizza.id === id);
                  if (!pizza) return null;
                  return (
                    <TableRow key={id}>
                      <TableCell>
                        <img src={pizza.img} alt={pizza.name} className="size-16 rounded shadow-lg hover-rotate" />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="secondary" size="sm" onClick={() => editQuantity(id, quantity - 1)}>
                            <MinusIcon className="size-3"/>
                          </Button>
                          <span className="font-semibold">{quantity}</span>
                          <Button variant="secondary" size="sm" onClick={() => editQuantity(id, quantity + 1)}>
                            <PlusIcon className="size-3"/>
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>{pizza.name}</TableCell>
                      <TableCell className="text-right font-bold text-lg">{(pizza.price * quantity).toFixed(2)} €</TableCell>
                      <TableCell>
                        <Button variant="destructive" size="sm" onClick={() => removeFromCart(id)}>
                          <TrashIcon />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col gap-4 rounded-lg shadow-xl p-6 bg-secondary">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold">Total</span>
              <span className="text-3xl font-extrabold">
                {cart
                  .reduce((total, item) => {
                    const pizza = pizzas.find((pizza) => pizza.id === item.id);
                    return total + (pizza ? pizza.price * item.quantity : 0);
                  }, 0)
                  .toFixed(2)}{" "}
                €
              </span>
            </div>
            <Button
              size="lg"
              className="text-lg"
              onClick={() => {
                emptyCart();
                toast.success("La commande a été passée avec succès ! 🎉");
                navigate("/");
              }}
            >
              Passer commande
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
