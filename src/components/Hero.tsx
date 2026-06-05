import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onOpenOrder: () => void;
}

export default function Hero({ onOpenOrder }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F5] text-neutral-900 pt-10 pb-16 lg:py-24 border-b border-neutral-200/50" id="hero-section">
      {/* Decorative Warm Ambient Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-brand-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Copy and CTA Container */}
        <div className="max-w-3xl flex flex-col items-start text-left space-y-6 md:space-y-8" id="hero-copy-container">
          
          {/* Headline and Emotional Trigger */}
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tighter uppercase leading-[0.95]"
              id="hero-headline"
            >
              O Ponto <span className="text-brand-primary">Perfeito</span><br className="hidden sm:inline"/> do Seu Desejo.
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-neutral-600 text-base sm:text-lg md:text-xl font-sans font-light leading-relaxed max-w-2xl"
              id="hero-subheadline"
            >
              Hambúrgueres artesanais suculentos com tempero único em um ambiente acolhedor. Viva a experiência nota máxima do <span className="text-neutral-950 font-semibold">Parque Cisper</span>. Do delivery ágil e seguro ao salão acolhedor!
            </motion.p>
          </div>

          {/* Main Action Trigger Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="w-full sm:w-auto flex flex-col sm:flex-row gap-4 items-center"
            id="hero-actions"
          >
            <button
              onClick={onOpenOrder}
              className="w-full sm:w-auto text-center group bg-brand-primary hover:bg-neutral-800 text-white font-display font-black text-lg md:text-xl px-10 py-5 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition-all uppercase tracking-tight flex items-center justify-center gap-3 cursor-pointer animate-pulse"
              id="hero-primary-button"
            >
              <span>Ver Cardápio e Pedir Agora</span>
              <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1.5 transition-transform" />
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
