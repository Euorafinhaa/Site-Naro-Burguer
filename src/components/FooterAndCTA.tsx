import { motion } from "motion/react";
import { Phone, MapPin, Clock, Instagram } from "lucide-react";

interface FooterProps {
  onOpenOrder: () => void;
}

export default function FooterAndCTA({ onOpenOrder }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF9F5] text-neutral-900 pt-0 scroll-mt-20 border-t border-neutral-200/80" id="contato">
      
      {/* 6. Main Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="footer-details-grid">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          
          {/* Col 1: About / Brand (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-4" id="footer-col-about">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-primary flex items-center justify-center font-display font-black text-white text-lg shadow-lg">
                N
               </div>
               <div>
                <h4 className="font-display font-black text-lg text-neutral-900 leading-none uppercase tracking-tighter">Naro <span className="text-brand-primary">Burguer</span></h4>
                <span className="text-[9px] text-neutral-400 font-mono tracking-widest block mt-1 uppercase">HAMBURGUERIA ARTESANAL</span>
               </div>
            </div>

            <p className="text-neutral-600 text-xs leading-relaxed max-w-sm">
              Sabor inigualável, carne no ponto e atendimento ágil na Zona Leste de São Paulo. Visite nosso espaço ou faça seu pedido no nosso site!
            </p>
          </div>

          {/* Col 2: Info (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-4 text-left" id="footer-col-hours">
            <h5 className="font-display font-extrabold text-xs uppercase tracking-widest text-brand-primary">Funcionamento</h5>
            <ul className="space-y-3.5 text-xs text-neutral-600">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-neutral-900 font-medium">Segunda a Domingo:</strong>
                  Das 18:00h às 23:30h
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-neutral-900 font-medium">Feriados e Finais de Semana:</strong>
                  Consulte os horários especiais no WhatsApp
                </div>
              </li>
            </ul>
          </div>

          {/* Col 3: Contatos (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4 text-left" id="footer-col-contact">
            <h5 className="font-display font-extrabold text-xs uppercase tracking-widest text-brand-primary">Contato</h5>
            <ul className="space-y-3.5 text-xs text-neutral-600">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-primary shrink-0" />
                <a href="https://wa.me/5511915130083" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors font-medium">
                  (11) 91513-0083
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-brand-primary shrink-0" />
                <a href="https://www.instagram.com/naro_burguer?igsh=ZXowMzRqeGI3dzRj" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors font-medium">
                  @naro_burguer
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Endereço (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-4 text-left" id="footer-col-address">
            <h5 className="font-display font-extrabold text-xs uppercase tracking-widest text-brand-primary">Onde Estamos</h5>
            <div className="flex items-start gap-2.5 text-xs text-neutral-600 leading-normal">
              <MapPin className="w-4.5 h-4.5 text-brand-primary shrink-0 mt-0.5" />
              <div>
                Rua Wenceslau Guimarães, 493 - Parque Cisper, São Paulo - SP, CEP 03823-000. <br />
                <a
                  href="https://maps.google.com/?q=Rua+Wenceslau+Guimaraes+493+Parque+Cisper+Sao+Paulo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-brand-primary hover:text-neutral-800 transition-colors mt-2 font-bold"
                >
                  Abrir mapa interativo &rarr;
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Divider and legal row */}
        <div className="mt-16 pt-8 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 font-mono" id="footer-outro">
          <p>© {currentYear} Naro Burguer. Todos os direitos reservados.</p>
          <p className="mt-2 sm:mt-0">
            Naro Burguer Ltda • CNPJ sob consulta • Desenvolvido com carinho para máxima satisfação
          </p>
        </div>
      </div>

    </footer>
  );
}
