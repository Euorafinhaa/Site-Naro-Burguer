import { useState, useMemo } from "react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";
import { Heart, ShoppingBag, Plus } from "lucide-react";

interface MenuOverviewProps {
  onAddItem: (item: MenuItem) => void;
}

type FilterCategory = "artesanais" | "smash" | "classicos" | "lanche-de-10" | "combo" | "acai" | "porcoes" | "bebidas";

export default function MenuOverview({ onAddItem }: MenuOverviewProps) {
  const [filter, setFilter] = useState<FilterCategory>("artesanais");

  // Filter items elegantly based on selected category type
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  // Favorite handler simulation to delight users
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const categories = [
    { id: "artesanais" as FilterCategory, label: "Artesanais" },
    { id: "smash" as FilterCategory, label: "Smash" },
    { id: "classicos" as FilterCategory, label: "Clássicos" },
    { id: "lanche-de-10" as FilterCategory, label: "Lanche de 10" },
    { id: "combo" as FilterCategory, label: "Combo" },
    { id: "acai" as FilterCategory, label: "Açaí" },
    { id: "porcoes" as FilterCategory, label: "Porções" },
    { id: "bebidas" as FilterCategory, label: "Bebidas" },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#FAF9F5] text-neutral-900 scroll-mt-20 border-y border-neutral-200/50" id="cardapio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with light/premium contrast */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-brand-primary/10 text-brand-primary text-xs font-mono font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider" id="menu-badge">
            🍔 Cardápio Completo da Casa
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tighter uppercase leading-none text-neutral-900" id="menu-heading">
            Monte Seu Prato <span className="text-brand-primary">com Nossas Delícias</span>
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto font-sans font-normal leading-relaxed">
            Hambúrgueres de alta qualidade grelhados perfeitamente, porções crocantes irresistíveis e bebidas ultra geladas.
          </p>
        </div>

        {/* Categories Tab selectors (highly responsive, horizontal scroll on mobile) */}
        <div className="flex justify-start md:justify-center items-center gap-2 mb-10 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-brand-primary-light touch-pan-x" id="menu-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`font-display font-black text-xs sm:text-sm px-5 py-3 rounded-2xl border transition-all cursor-pointer uppercase tracking-tight whitespace-nowrap shrink-0 ${
                filter === cat.id
                  ? "bg-brand-primary border-brand-primary text-white shadow-lg shadow-brand-primary/20 scale-[1.02]"
                  : "border-neutral-200/80 bg-white hover:bg-neutral-50 hover:border-neutral-300 text-neutral-600"
              }`}
              id={`filter-tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gourmet Grid Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="menu-items-grid">
          {filteredItems.map((item) => {
            const isFav = !!favorites[item.id];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between bg-white border border-neutral-100 rounded-[28px] overflow-hidden shadow-sm hover:shadow-xl hover:translate-y-[-4px] hover:border-brand-primary/20 transition-all duration-300 text-left relative group"
                id={`menu-item-card-${item.id}`}
              >
                {/* Image layout container */}
                <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden border-b border-neutral-100">
                  {/* Category & Tags Row */}
                  <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1.5 pointer-events-none">
                    {item.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="bg-neutral-900/90 backdrop-blur-md text-brand-secondary text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Delight-focused Favorite Heart Button */}
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm shadow-sm hover:scale-110 active:scale-95 flex items-center justify-center border border-neutral-200/30 transition-all cursor-pointer group/fav"
                    aria-label="Favoritar"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors duration-150 ${
                        isFav
                          ? "fill-red-500 text-red-500 scale-110"
                          : "text-neutral-400 group-hover/fav:text-red-500"
                      }`}
                    />
                  </button>

                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    id={`item-img-${item.id}`}
                  />
                </div>

                {/* Content info card area */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-xl text-neutral-900 leading-tight uppercase tracking-tight group-hover:text-brand-primary transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  {/* Price Label and Add to Cart Button */}
                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[9px] text-neutral-400 font-mono tracking-wider uppercase">Valor de Venda</span>
                      <span className="text-2xl font-display font-black text-neutral-900 tracking-tight">
                        R$ {item.price.toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={() => onAddItem(item)}
                      className="bg-brand-primary hover:bg-neutral-800 active:scale-95 text-white py-3.5 px-5.5 rounded-2xl shadow-md shadow-brand-primary/10 font-display font-black text-xs uppercase tracking-tight transition-all flex items-center gap-1.5 cursor-pointer"
                      id={`add-button-${item.id}`}
                    >
                      <Plus className="w-4 h-4 text-white stroke-[3.5px]" />
                      <span>Adicionar</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}
