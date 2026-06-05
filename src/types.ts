export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  description?: string;
  isCustom?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags: string[];
  image: string;
  category: "artesanais" | "smash" | "classicos" | "lanche-de-10" | "combo" | "acai" | "porcoes" | "bebidas";
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  period: string;
  source: string;
}

export interface IngredientOption {
  id: string;
  name: string;
  category: "pao" | "carne" | "queijo" | "adicionais";
  priceExtra: number;
  emoji: string;
}

export interface CustomBurger {
  pao: string;
  carne: string;
  queijo: string;
  adicionais: string[];
}
