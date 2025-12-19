export const pizzas: {
  id: string;
  img: string;
  name: string;
  price: number;
  description: string;
  details: { size: string; preparationTime: string; cookingType: string };
}[] = [
  {
    id: "margherita",
    name: "Margherita",
    img: "/assets/img/pizza-margherita.png",
    price: 10.5,
    description: "La classique napolitaine avec sauce tomate San Marzano, mozzarella fior di latte et basilic frais.",
    details: {
      size: "30 cm",
      preparationTime: "15-20 minutes",
      cookingType: "Four à bois traditionnel",
    },
  },
  {
    id: "reine",
    name: "Reine",
    img: "/assets/img/pizza-reine.png",
    price: 12.0,
    description: "Sauce tomate, mozzarella fondante, jambon blanc italien et champignons de Paris frais.",
    details: {
      size: "30 cm",
      preparationTime: "15-20 minutes",
      cookingType: "Four à bois traditionnel",
    },
  },
  {
    id: "diavola",
    name: "Diavola",
    img: "/assets/img/pizza-diavola.png",
    price: 13.5,
    description: "Pour les amateurs de piquant : sauce tomate, mozzarella et spianata piccante (salami pimenté).",
    details: {
      size: "30 cm",
      preparationTime: "15-20 minutes",
      cookingType: "Four à bois traditionnel",
    },
  },
  {
    id: "4-fromages",
    name: "4 Fromages",
    img: "/assets/img/pizza-4-fromages.png",
    price: 14.0,
    description: "Base crème, mélange onctueux de mozzarella, gorgonzola, chèvre et copeaux de parmesan.",
    details: {
      size: "30 cm",
      preparationTime: "18-22 minutes",
      cookingType: "Four à bois traditionnel",
    },
  },
  {
    id: "vegetarienne",
    name: "Végétarienne",
    img: "/assets/img/pizza-vegetarienne.png",
    price: 12.5,
    description: "Sauce tomate, mozzarella, poivrons grillés, oignons rouges, olives noires et roquette.",
    details: {
      size: "30 cm",
      preparationTime: "15-20 minutes",
      cookingType: "Four à bois traditionnel",
    },
  },
  {
    id: "hawaienne",
    name: "Hawaïenne",
    img: "/assets/img/pizza-hawaienne.png",
    price: 11.5,
    description: "Le mélange sucré-salé controversé mais délicieux : tomate, mozzarella, jambon et ananas.",
    details: {
      size: "30 cm",
      preparationTime: "15-20 minutes",
      cookingType: "Four à bois traditionnel",
    },
  },
];
