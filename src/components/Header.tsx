import { motion } from "motion/react";
import { Star, ShieldCheck, MapPin, Send, ShoppingBag } from "lucide-react";

interface HeaderProps {
  onOpenOrder: () => void;
  cartCount?: number;
}

export default function Header({ onOpenOrder, cartCount = 0 }: HeaderProps) {
  // Let's check current time if they are open. Hours: Opens at 18:00 (6 PM) daily.
  const currentHour = new Date().getUTCHours() - 3; // SP timezone estimate
  const isOpenNow = currentHour >= 18 || currentHour < 1; // estimates open window

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-start gap-4 md:gap-8">
        {/* Brand Identity Branding */}
        <div className="flex items-center -ml-4 sm:-ml-6 md:-ml-8 shrink-0">
          <img
            src="/src/assets/images/naro_burguer_logo_1780684271412.png"
            alt="Naro Burguer Logo"
            className="h-16 md:h-18 w-auto object-contain cursor-pointer mix-blend-multiply bg-transparent"
            referrerPolicy="no-referrer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            id="brand-logo"
          />
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600 shrink-0">
          <a href="#diferenciais" className="hover:text-neutral-900 hover:underline underline-offset-4 decoration-brand-primary transition-colors hover:scale-105 transform duration-150">
            Diferenciais
          </a>
          <a href="#reputacao" className="hover:text-neutral-900 hover:underline underline-offset-4 decoration-brand-primary transition-colors hover:scale-105 transform duration-150">
            Avaliações
          </a>
          <a href="#cardapio" className="hover:text-neutral-900 hover:underline underline-offset-4 decoration-brand-primary transition-colors hover:scale-105 transform duration-150">
            Cardápio
          </a>
        </nav>

        {/* Shopping Bag Button */}
        <div className="ml-auto flex items-center">
          <button
            onClick={onOpenOrder}
            className="relative flex items-center justify-center p-2 rounded-full text-neutral-900 hover:text-neutral-700 bg-transparent hover:bg-neutral-100/50 hover:scale-110 active:scale-95 transition-all cursor-pointer duration-150 focus:outline-none"
            aria-label="Sacola de Compras"
            id="header-shopping-bag"
          >
            <ShoppingBag className="w-7 h-7 stroke-[1.75]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-brand-primary text-white text-[10px] font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center shadow animate-scaleIn">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
