import { Flame, Sparkles, HeartHandshake, Coins, Clock, Star } from "lucide-react";
import { motion } from "motion/react";

export default function Diferenciais() {
  const list = [
    {
      icon: <Flame className="w-6 h-6 text-brand-primary" />,
      title: "Carne no Ponto Perfeito",
      description: "Blend bovino de alta qualidade moído diariamente. Grelhado na chama em alta temperatura para reter toda a suculência e o molhado natural da carne.",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-brand-secondary" />,
      title: "Batata Frita Super Crocante",
      description: "Nossas batatas vêm sequinhas, douradas e extremamente crocantes. Temperadas com sal refinado de parrilla e um toque perfumado de alecrim fresco.",
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-brand-primary" />,
      title: "Atendimento Ágil & Acolhedor",
      description: "Seja no delivery ou no nosso aconchegante salão físico, nossa equipe trabalha com carinho para garantir rapidez e um sorriso acolhedor no rosto.",
    },
    {
      icon: <Coins className="w-6 h-6 text-brand-secondary" />,
      title: "Preço Justo de Verdade",
      description: "Qualidade de burgueria gourmet sem cobrar preços abusivos. Nossos lanches e porções variam de R$ 20 a R$ 40 por pessoa para caber no bolso.",
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white text-neutral-900 scroll-mt-20 border-b border-neutral-200/50" id="diferenciais">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1 bg-brand-primary/10 text-brand-primary text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider" id="diffs-badge">
            ⚡ SEGREDOS DO NOSSO SUCESSO
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tighter uppercase leading-none text-neutral-900" id="diffs-heading">
            Por que a Naro Burguer é <span className="text-brand-primary">tão comentada?</span>
          </h2>

        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="diff-cards-grid">
          {list.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative p-6 md:p-8 rounded-3xl bg-[#FAF9F5]/70 border border-neutral-200/50 hover:border-brand-primary/40 hover:bg-[#FAF9F5] transition-all group duration-300 text-left"
              id={`diff-card-${index}`}
            >
              {/* Icon Background Container */}
              <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-brand-primary/10 flex items-center justify-center mb-6 border border-neutral-200 group-hover:border-brand-primary/30 transition-colors shadow-sm">
                {item.icon}
              </div>

              {/* Title & Description */}
              <h3 className="font-display font-bold text-lg text-neutral-800 mb-3 tracking-tight group-hover:text-brand-primary transition-colors">
                {item.title}
              </h3>
              
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed font-sans font-normal">
                {item.description}
              </p>

              {/* Decorative Arrow Indicator */}
              <div className="absolute right-6 bottom-6 w-1.5 h-1.5 rounded-full bg-neutral-200 group-hover:bg-brand-primary group-hover:scale-150 transition-all" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
