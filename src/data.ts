import { MenuItem, Review, IngredientOption } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  // --- CATEGORIA: ARTESANAIS ---
  {
    id: "artesanal-burguer",
    name: "Burguer",
    description: "Pão de brioche, blend 150g, queijo cheddar, maionese especial e molho da casa.",
    price: 22.99,
    category: "artesanais",
    tags: ["Artesanal", "Favorito"],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "artesanal-salad",
    name: "Salad",
    description: "Pão de brioche, blend 150g, queijo, alface, tomate, cebola roxa, picles, maionese especial e molho da casa.",
    price: 25.99,
    category: "artesanais",
    tags: ["Fresco", "Mais Pedido"],
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "artesanal-bacon",
    name: "Bacon",
    description: "Pão, hambúrguer artesanal de 150g, bacon, queijo, alface, tomate, cebola roxa e maionese.",
    price: 28.99,
    category: "artesanais",
    tags: ["Super Bacon", "Crocante"],
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "artesanal-naro",
    name: "Naro Burguer",
    description: "Pão, Blend 150g, queijo mussarela, bacon, calabresa, ovo, alface, tomate, cebola roxa, maionese da casa.",
    price: 31.99,
    category: "artesanais",
    tags: ["Casa", "O Mais Monstro"],
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "artesanal-hexa",
    name: "Hexa Burguer (Edição Limitada)",
    description: "Pão verde especial, blend artesanal, cheddar generoso e adicionais premium da casa.",
    price: 34.99,
    category: "artesanais",
    tags: ["Exclusivo", "Edição Limitada"],
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600&auto=format&fit=crop"
  },

  // --- CATEGORIA: SMASH ---
  {
    id: "smash-burguer-single",
    name: "Smash Burguer",
    description: "Hambúrguer estilo smash prensado na chapa com queijo derretido e pão brioche macio.",
    price: 15.99,
    category: "smash",
    tags: ["Smash", "Rápido"],
    image: "https://images.unsplash.com/photo-1547584370-2cc98b8b8dc8?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "smash-burguer-double",
    name: "Smash Duplo Cheddar",
    description: "Dois blends smash prensados, muito queijo cheddar derretido e molho barbecue.",
    price: 19.99,
    category: "smash",
    tags: ["Duplo", "Suculento"],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop"
  },

  // --- CATEGORIA: CLÁSSICOS ---
  {
    id: "classico-cheese-salada",
    name: "Cheese Salada Clássico",
    description: "Pão de hambúrguer tradicional, hambúrguer de 100g, queijo mussarela, alface fresca, tomate fatiado e molho verde.",
    price: 12.99,
    category: "classicos",
    tags: ["Clássico", "Fresco"],
    image: "https://images.unsplash.com/photo-1513185158878-8d8c2a2a3d3e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "classico-x-calabresa",
    name: "X-Calabresa da Casa",
    description: "Pão tradicional, calabresa fatiada na chapa, queijo mussarela derretido, alface, tomate e maionese.",
    price: 14.99,
    category: "classicos",
    tags: ["Saboroso", "Tradição"],
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600&auto=format&fit=crop"
  },

  // --- CATEGORIA: LANCHE DE 10 ---
  {
    id: "lanche10-burguer",
    name: "Cheese Burguer de R$ 10",
    description: "Pão tradicional super macio, hambúrguer industrial de 56g, queijo derretido e maionese artesanal.",
    price: 10.00,
    category: "lanche-de-10",
    tags: ["Econômico", "Preço Fixo"],
    image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "lanche10-misto",
    name: "Misto Quente de R$ 10",
    description: "Pão francês ou de fôrma na chapa com queijo mussarela duplo derretido e fatias de presunto.",
    price: 10.00,
    category: "lanche-de-10",
    tags: ["Promoção", "Fome Rápida"],
    image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?q=80&w=600&auto=format&fit=crop"
  },

  // --- CATEGORIA: COMBO ---
  {
    id: "combo-casal",
    name: "Artesanal Casal (Combo)",
    description: "2 Burgers Salad, 2 batatas individuais bem crocantes e 1 guaraná ou Coca-Cola 600ml.",
    price: 64.99,
    category: "combo",
    tags: ["Melhor Preço", "Mais Vendido"],
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "combo-individual-naro",
    name: "Combo Naro Individual",
    description: "1 Burger Salad + 1 batata frita individual + 1 refrigerante lata 350ml.",
    price: 38.99,
    category: "combo",
    tags: ["Individual", "Completo"],
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=600&auto=format&fit=crop"
  },

  // --- CATEGORIA: AÇAÍ ---
  {
    id: "acai-tradicional",
    name: "Açaí Especial Copo 400ml",
    description: "Açaí cremoso batido na hora, acompanhado de fatias de banana, granola crocante e leite condensado.",
    price: 18.00,
    category: "acai",
    tags: ["Doce", "Energia"],
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "acai-monstro-naro",
    name: "Açaí do Naro 500ml",
    description: "Copo de 500ml ultra recheado: leite em pó Ninho, fatias de morango fresco, Nutella original e granola.",
    price: 24.00,
    category: "acai",
    tags: ["Premium", "Sensação"],
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=600&auto=format&fit=crop"
  },

  // --- CATEGORIA: PORÇÕES ---
  {
    id: "porcao-batata-media",
    name: "Batata Frita Média",
    description: "Porção generosa de batatas fritas super douradas, sequinhas e crocantes.",
    price: 15.99,
    category: "porcoes",
    tags: ["Acompanhamento", "Crocante"],
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "porcao-onion-rings",
    name: "Cebola Empanada Média",
    description: "Anéis de cebola selecionados e empanados com casquinha crocante saborosa.",
    price: 16.99,
    category: "porcoes",
    tags: ["Petisco", "O queridinho"],
    image: "https://images.unsplash.com/photo-1639024471283-2bc7b3c6a267?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "porcao-batata-supreme",
    name: "Batata Supreme com Cheddar e Bacon",
    description: "Batatas fritas cobertas com uma avalanche de queijo cheddar cremoso e bacon bem crocante salpicado.",
    price: 26.99,
    category: "porcoes",
    tags: ["Irresistível", "Para Compartilhar"],
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop"
  },

  // --- CATEGORIA: BEBIDAS ---
  {
    id: "bebida-soft",
    name: "Coca-Cola / Guaraná (Lata 350ml)",
    description: "Lata trincando de gelada.",
    price: 6.99,
    category: "bebidas",
    tags: ["Gelada", "Refrescante"],
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "bebida-h2o",
    name: "H2O 500ml (Limoneto ou Limão)",
    description: "Bebida leve e saborosa de limão levemente gaseificada.",
    price: 7.99,
    category: "bebidas",
    tags: ["Zero Açúcar", "Refrescante"],
    image: "https://images.unsplash.com/photo-1610970881699-44a5587caa90?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "bebida-coca2l",
    name: "Coca-Cola 2L",
    description: "Tamanho perfeito para compartilhar no seu combo.",
    price: 15.99,
    category: "bebidas",
    tags: ["Família", "Gelada"],
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=600&auto=format&fit=crop"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev1",
    author: "Felipe S. Ramos",
    rating: 5,
    text: "Simplesmente maravilhoso, com destaque para o tempo da carne e atendimento!",
    period: "há 2 semanas",
    source: "Google Local Guide"
  },
  {
    id: "rev2",
    author: "Beatriz Oliveira",
    rating: 5,
    text: "As porções e outros lanches também são maravilhosos. A batata veio sequinha e crocante, e o refrigerante, bem gelado.",
    period: "há 1 mês",
    source: "Google Places"
  },
  {
    id: "rev3",
    author: "Rodrigo Mendes",
    rating: 5,
    text: "Comecei pedindo no delivery e agora tem a hamburgueria que conta com atendimento ágil, acolhedor e aconchegante. Localização excelente.",
    period: "há 3 dias",
    source: "Google Local Guide"
  }
];

export const INGREDIENT_OPTIONS: IngredientOption[] = [
  // Pães
  { id: "p1", name: "Pão Brioche Selado", category: "pao", priceExtra: 0, emoji: "🍔" },
  { id: "p2", name: "Pão Australiano Honey", category: "pao", priceExtra: 3.00, emoji: "🟤" },
  
  // Carne
  { id: "c1", name: "1x Blend Smash 110g", category: "carne", priceExtra: 0, emoji: "🥩" },
  { id: "c2", name: "2x Blends Smash 220g", category: "carne", priceExtra: 9.00, emoji: "🥩🥩" },
  { id: "c3", name: "3x Blends Smash 330g", category: "carne", priceExtra: 16.00, emoji: "🥩🥩🥩" },

  // Queijo
  { id: "q1", name: "Cheddar Cremoso", category: "queijo", priceExtra: 0, emoji: "🧀" },
  { id: "q2", name: "Queijo Prato Suave", category: "queijo", priceExtra: 0, emoji: "🧀" },
  { id: "q3", name: "Duplo Cheddar + Prato", category: "queijo", priceExtra: 4.00, emoji: "🧀🧀" },

  // Adicionais
  { id: "a1", name: "Bacon Crocante fatiado", category: "adicionais", priceExtra: 4.50, emoji: "🥓" },
  { id: "a2", name: "Cebola Caramelizada", category: "adicionais", priceExtra: 3.50, emoji: "🧅" },
  { id: "a3", name: "Alface e Tomate Fresco", category: "adicionais", priceExtra: 2.00, emoji: "🥗" },
  { id: "a4", name: "Maionese Artesanal Verde", category: "adicionais", priceExtra: 2.00, emoji: "🥑" },
];
