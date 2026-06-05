import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SocialProof from "./components/SocialProof";
import Diferenciais from "./components/Diferenciais";
import MenuOverview from "./components/MenuOverview";
import FooterAndCTA from "./components/FooterAndCTA";
import OrderModal from "./components/OrderModal";
import { CartItem, MenuItem } from "./types";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Cart operations helpers
  const handleAddItem = (item: MenuItem | CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
          description: "description" in item ? item.description : undefined,
          isCustom: "isCustom" in item ? item.isCustom : false,
        },
      ];
    });
  };

  const handleDecreaseItem = (itemId: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return prev.filter((i) => i.id !== itemId);
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalQuantities = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalPrice = cart.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

  const handleHeaderCta = () => {
    if (cart.length > 0) {
      setIsModalOpen(true);
    } else {
      const el = document.getElementById("cardapio");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark font-sans text-brand-dark select-none pb-28 relative" id="app-root-container">
      {/* Sticky Premium Header with scroll triggers */}
      <Header onOpenOrder={handleHeaderCta} cartCount={totalQuantities} />

      <main className="relative">
        {/* 1. Hero Section */}
        <Hero onOpenOrder={handleHeaderCta} />



        {/* 4. Menu Overview Grid Section */}
        <MenuOverview onAddItem={handleAddItem} />


        {/* 3. Diferenciais Section */}
        <Diferenciais />

        {/* 2. Social Proof Section */}
        <SocialProof />

        {/* 7. Footer & Final conversion CTA */}
        <FooterAndCTA onOpenOrder={handleHeaderCta} />
      </main>

      {/* Convert Gateway Flow Checkout Modal */}
      <OrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        cartItems={cart}
        totalPrice={totalPrice}
        onClearCart={handleClearCart}
        onAddItem={handleAddItem}
        onDecreaseItem={handleDecreaseItem}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
