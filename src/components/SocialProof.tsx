import { motion } from "motion/react";
import { Star, Quote, Heart, CheckCircle2, Award } from "lucide-react";
import { REVIEWS } from "../data";

export default function SocialProof() {
  return (
    <section className="py-16 md:py-24 bg-[#FDFDFB] text-neutral-900 scroll-mt-20 border-b border-neutral-200/50" id="reputacao">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-brand-primary/10 text-brand-primary text-xs font-mono font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider" id="reputation-badge">
            <Award className="w-3.5 h-3.5 text-brand-primary" /> REPUTAÇÃO INVEJÁVEL
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tighter uppercase leading-none text-neutral-900" id="reputation-heading">
            Nota Máxima <span className="text-brand-primary">5.0 Estrelas</span> no Google Maps!
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto font-sans font-normal leading-relaxed">
            Garantir a melhor experiência da primeira à última mordida é nossa missão. Veja o que nossos clientes dizem com total honestidade:
          </p>
        </div>

        {/* Reputation Overview Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16" id="reputation-panel-grid">
          
          {/* Big Score Card */}
          <div className="lg:col-span-4 bg-white border border-neutral-200/80 text-neutral-900 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden shadow-sm" id="summary-badge-card">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl translate-x-8 -translate-y-8" />
            
            <div>
              <span className="text-xs font-mono text-brand-primary font-bold tracking-widest uppercase">AVALIAÇÃO GERAL</span>
              <div className="flex items-baseline gap-2 mt-4">
                <span className="font-display font-black text-6xl tracking-tight text-neutral-900">5.0</span>
                <span className="text-neutral-500 font-mono text-base font-semibold">/ 5.0</span>
              </div>
              
              <div className="flex gap-1.5 mt-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-brand-secondary text-brand-secondary" />
                ))}
              </div>
            </div>

            <div className="space-y-4 mt-8 pt-8 border-t border-neutral-100 text-left">
              <div className="flex items-center justify-between text-xs text-neutral-700 font-sans">
                <span>Atendimento</span>
                <span className="font-mono text-brand-primary font-bold">Excelente (100%)</span>
              </div>
              <div className="flex items-center justify-between text-xs text-neutral-700 font-sans">
                <span>Ponto da Carne</span>
                <span className="font-mono text-brand-primary font-bold">Perfeito (100%)</span>
              </div>
              <div className="flex items-center justify-between text-xs text-neutral-700 font-sans">
                <span>Custo-Benefício</span>
                <span className="font-mono text-brand-primary font-bold">Imbatível (100%)</span>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between pt-4 border-t border-neutral-100">
              <span className="text-xs text-neutral-500 font-mono">Baseado em 21 avaliações</span>
              <span className="flex items-center gap-1 text-[11px] text-[#16a34a] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#16a34a]" /> 100% RECOMENDADO
              </span>
            </div>
          </div>

          {/* Testimonials Masonry/List (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6" id="reviews-cards-list">
            {REVIEWS.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                className="bg-white border border-neutral-200/80 rounded-3xl p-6 md:p-8 shadow-sm hover:border-brand-primary/30 hover:shadow-md transition-all text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                id={`review-card-${review.id}`}
              >
                <div className="space-y-3 flex-1">
                  {/* Rating Stars & quote icon */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-brand-primary text-brand-primary" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-brand-primary/10 shrink-0" />
                  </div>

                  {/* Comment */}
                  <p className="text-neutral-700 italic font-normal font-sans leading-relaxed text-sm sm:text-base pr-4">
                    "{review.text}"
                  </p>

                  {/* Author Meta */}
                  <div className="flex items-center gap-2.5 pt-2">
                    <div className="w-8 h-8 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-display font-bold text-xs border border-brand-primary/20">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-neutral-800 font-display font-bold text-xs sm:text-sm">{review.author}</h4>
                      <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 font-mono uppercase font-semibold">
                        <span>{review.source}</span>
                        <span>•</span>
                        <span>{review.period}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
