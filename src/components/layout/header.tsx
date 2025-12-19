import { CartContext } from "@/contexts/cart";
import { HomeIcon, PizzaIcon, ShoppingCartIcon } from "lucide-react";
import { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

export default function Header() {
  const cartContext = useContext(CartContext);

  const navLinks = useMemo(
    () => [
      {
        path: "/",
        label: "Accueil",
        icon: <HomeIcon />,
      },
      {
        path: "/pizzas",
        label: "Nos pizzas",
        icon: <PizzaIcon />,
      },
      { path: "/cart", label: `Mon panier ${cartContext ? `(${cartContext.cart.length})` : "(0)"}`, icon: <ShoppingCartIcon /> },
    ],
    [cartContext]
  );

  return (
    <header className="p-4 shadow-lg flex items-center justify-between sticky top-0 bg-background/70 backdrop-blur-md z-30 h-20 border-b-4 border-primary">
      <Link to="/">
        <img src="/assets/img/logo.png" alt="Pizz'Alphonse Logo" className="size-16 rounded-full hover:animate-spin" />
      </Link>
      <nav>
        <ul className="flex items-center">
          {navLinks.map(({ path, label, icon }) => (
            <li key={path}>
              <Link to={path}>
                <Button variant="link">
                  {icon} {label}
                </Button>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
