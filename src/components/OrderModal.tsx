import { motion, AnimatePresence } from "motion/react";
import { X, Send, MapPin, User, ClipboardCheck, ArrowRight, ArrowLeft, Trash2, Plus, Minus, CreditCard, Wallet, Landmark } from "lucide-react";
import { useState, useEffect, FormEvent } from "react";
import { CartItem } from "../types";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  totalPrice: number;
  onClearCart: () => void;
  onAddItem: (item: CartItem) => void;
  onDecreaseItem: (itemId: string) => void;
  onRemoveItem: (itemId: string) => void;
}

type PaymentMethod = "PIX" | "Cartao" | "Dinheiro";

export default function OrderModal({
  isOpen,
  onClose,
  cartItems,
  totalPrice,
  onClearCart,
  onAddItem,
  onDecreaseItem,
  onRemoveItem,
}: OrderModalProps) {
  const whatsappNumber = "5511915130083";

  // Checkout workflow step
  const [step, setStep] = useState<1 | 2>(1);

  // Form input states
  const [nome, setNome] = useState("");
  const [opcao, setOpcao] = useState<"Entrega" | "Retirada">("Entrega");
  const [endereco, setEndereco] = useState("");
  const [formaPagamento, setFormaPagamento] = useState<PaymentMethod>("PIX");
  const [trocoPara, setTrocoPara] = useState("");
  const [formError, setFormError] = useState("");

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFormError("");
    }
  }, [isOpen]);

  const formatMessage = () => {
    const itemsText = cartItems
      .map(
        (item) =>
          `• ${item.quantity}x ${item.name} (R$ ${(item.price * item.quantity).toFixed(2)})${
            item.isCustom && item.description ? `\n   _${item.description}_` : ""
          }`
      )
      .join("\n");

    const textAddress = opcao === "Retirada" ? "N/A - Retirada no Balcão" : endereco;

    let paymentMethodLabel = "PIX";
    if (formaPagamento === "Cartao") {
      paymentMethodLabel = "Cartão de Crédito/Débito";
    } else if (formaPagamento === "Dinheiro") {
      paymentMethodLabel = `Dinheiro${trocoPara.trim() ? ` (Troco para R$ ${trocoPara})` : " (Sem troco)"}`;
    }

    return [
      "🍔 NOVO PEDIDO VIA SITE 🍔",
      "--------------------------------",
      `Cliente: ${nome.trim()}`,
      `Tipo: ${opcao}`,
      `Forma de Pagamento: ${paymentMethodLabel}`,
      "",
      "Itens do Pedido:",
      itemsText,
      "",
      `Total dos Itens: R$ ${totalPrice.toFixed(2)}`,
      "--------------------------------",
      "Endereço de Entrega:",
      textAddress.trim(),
    ].join("\n");
  };

  const handleNextStep = () => {
    if (cartItems.length === 0) {
      setFormError("A sua sacola está vazia. Adicione itens para continuar!");
      return;
    }
    setFormError("");
    setStep(2);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) {
      setFormError("Por favor, informe o seu nome para o pedido.");
      return;
    }
    if (opcao === "Entrega" && !endereco.trim()) {
      setFormError("Por favor, digite o seu endereço de entrega.");
      return;
    }

    setFormError("");
    
    // Trigger window open immediately
    const encodedMessage = encodeURIComponent(formatMessage());
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");

    // Clear cart or close on next tick, handled easily by leaving it open or letting the click happen.
    setTimeout(() => {
      onClearCart();
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm"
            id="modal-backdrop"
          />

          {/* Modal Container: White structure */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white border border-neutral-200 shadow-2xl z-10 p-6 md:p-8 text-neutral-900 my-8 flex flex-col max-h-[90vh]"
            id="order-modal-card"
          >
            {/* Header aesthetic orange brand line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-primary" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer focus:outline-none"
              aria-label="Separar"
              id="close-modal-button"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Stepper Header Indicator */}
            <div className="flex items-center justify-center gap-2 mb-6 mt-2">
              <span
                className={`text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
                  step === 1
                    ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/20"
                    : "bg-neutral-100 text-neutral-400"
                }`}
              >
                1. Carrinho
              </span>
              <div className="w-8 h-px bg-neutral-200" />
              <span
                className={`text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
                  step === 2
                    ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/20"
                    : "bg-neutral-100 text-neutral-400"
                }`}
              >
                2. Entrega e Pagamento
              </span>
            </div>

            {/* Form & Flow Sections */}
            <div className="flex-1 overflow-y-auto pr-1 -mr-1 py-1 space-y-6">
              {step === 1 ? (
                /* STEP 1: SUMMARY */
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="font-display text-2xl font-black uppercase tracking-tight text-neutral-900" id="step1-title">
                      Sua Sacola
                    </h3>
                    <p className="text-neutral-500 text-xs mt-1">
                      Revise os itens adicionados antes de informar os dados de entrega.
                    </p>
                  </div>

                  {cartItems.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <span className="text-4xl text-neutral-300">🛒</span>
                      <p className="text-neutral-500 font-medium text-sm">Sua sacola está vazia no momento.</p>
                      <button
                        onClick={onClose}
                        className="bg-neutral-900 hover:bg-neutral-800 text-white font-display uppercase text-xs font-bold px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                      >
                        Navegar Cardápio
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between text-sm bg-neutral-50 border border-neutral-150 rounded-2xl p-4 font-sans hover:shadow-sm transition-all"
                        >
                          <div className="text-left pr-3 flex-1">
                            <span className="font-extrabold text-neutral-900 text-sm sm:text-base leading-tight block">
                              {item.name}
                            </span>
                            {item.description && (
                              <p className="text-xs text-neutral-505 text-neutral-500 italic mt-0.5 max-w-[280px] break-words">
                                {item.description}
                              </p>
                            )}
                            <span className="text-brand-primary font-bold text-xs sm:text-sm font-mono block mt-1">
                              R$ {item.price.toFixed(2)} cda.
                            </span>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            {/* Quantity buttons */}
                            <div className="flex items-center gap-1.5 bg-neutral-200/60 rounded-xl p-1">
                              <button
                                type="button"
                                onClick={() => onDecreaseItem(item.id)}
                                className="w-7 h-7 hover:bg-neutral-300/80 text-neutral-800 rounded-lg flex items-center justify-center transition-colors cursor-pointer focus:outline-none"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-xs font-mono font-black px-1.5 min-w-[14px] text-center text-neutral-950">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onAddItem(item)}
                                className="w-7 h-7 hover:bg-neutral-300/80 text-neutral-800 rounded-lg flex items-center justify-center transition-colors cursor-pointer focus:outline-none"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Delete single-trash action button */}
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              className="w-9 h-9 flex items-center justify-center rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-500 hover:text-rose-600 transition-colors cursor-pointer focus:outline-none"
                              title="Remover produto completamente"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Summary Footer */}
                  {cartItems.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-neutral-100">
                      <div className="flex justify-between items-center bg-neutral-50 px-5 py-4 rounded-2xl border border-neutral-150">
                        <div>
                          <span className="block text-[10px] text-neutral-400 font-mono font-bold uppercase tracking-widest">
                            SUBTOTAL DO PEDIDO
                          </span>
                          <span className="text-xs text-neutral-550 text-neutral-500">Valores sem taxas de entrega</span>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-display font-black text-neutral-900">
                            R$ {totalPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={handleNextStep}
                        className="w-full relative overflow-hidden group bg-brand-primary hover:bg-neutral-800 text-white font-display font-black text-base uppercase py-4 rounded-2xl shadow-xl shadow-brand-primary/20 hover:shadow-brand-primary/35 transition-all text-center flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                        id="forward-to-delivery"
                      >
                        <span>Avançar para a Entrega</span>
                        <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* STEP 2: ADDRESS & DELIVERY & PAYMENT */
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  <div className="text-center mb-1">
                    <h3 className="font-display text-2xl font-black uppercase tracking-tight text-neutral-900" id="step2-title">
                      Dados de Envio
                    </h3>
                    <p className="text-neutral-505 text-neutral-500 text-xs mt-1">
                      Preencha simplificado para gerar seu comprovante no WhatsApp.
                    </p>
                  </div>

                  {/* Client Name Input */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                      Seu Nome *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        value={nome}
                        onChange={(e) => {
                          setNome(e.target.value);
                          if (formError) setFormError("");
                        }}
                        placeholder="Ex: João da Silva"
                        className="w-full bg-neutral-50 text-neutral-900 border border-neutral-200 rounded-xl py-3.5 pl-11 pr-4 text-sm focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all font-sans"
                        id="input-customer-name"
                      />
                    </div>
                  </div>

                  {/* Delivery or Collection Choice Options */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                      Como quer receber? *
                    </label>
                    <div className="grid grid-cols-1" id="delivery-type-selector">
                      <button
                        type="button"
                        onClick={() => {
                          setOpcao("Entrega");
                          if (formError) setFormError("");
                        }}
                        className="py-3 px-4 rounded-xl font-display font-black text-xs uppercase tracking-tight border transition-all flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none bg-brand-primary border-brand-primary text-white"
                      >
                        <span className="text-xl">🚴</span>
                        <span>Entrega</span>
                      </button>
                    </div>
                  </div>

                  {/* Address Area */}
                  {opcao === "Entrega" && (
                    <div className="space-y-1.5 animate-fadeIn">
                      <div className="flex justify-between items-center">
                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                          Endereço de Entrega *
                        </label>
                        <span className="text-[9px] text-brand-primary font-mono font-bold">SOMENTE ZONA LESTE, SP</span>
                      </div>
                      <div className="relative">
                        <span className="absolute left-4 top-4 text-neutral-400">
                          <MapPin className="w-5 h-5 shrink-0" />
                        </span>
                        <textarea
                          required
                          value={endereco}
                          onChange={(e) => {
                            setEndereco(e.target.value);
                            if (formError) setFormError("");
                          }}
                          rows={2.5}
                          placeholder="Ex: Rua das Rosas, 123 - Ap 42 - Bloco B - Ponte Rasa / São Paulo"
                          className="w-full bg-neutral-50 text-neutral-900 border border-neutral-200 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all font-sans leading-relaxed"
                          id="input-delivery-address"
                        />
                      </div>
                    </div>
                  )}

                  {/* Retirada Info Card */}
                  {opcao === "Retirada" && (
                    <div className="p-3.5 rounded-2xl bg-brand-primary/5 text-xs text-neutral-700 leading-relaxed border border-brand-primary/15">
                      <span className="block font-bold text-brand-primary uppercase text-[9px] font-mono mb-0.5">
                        📍 Localização para Retirada
                      </span>
                      <p>Retirada física no balcão: Cisper / Ermelino Matarazzo (Zona Leste).</p>
                      <p className="text-neutral-500 mt-1 font-semibold">Ready time: 20-30 minutos.</p>
                    </div>
                  )}

                  {/* CUSTOM SECTION: Forms of Payment */}
                  <div className="space-y-2 pt-1">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                      Forma de Pagamento *
                    </label>
                    <div className="grid grid-cols-3 gap-2.5" id="payment-methods-grid">
                      <button
                        type="button"
                        onClick={() => setFormaPagamento("PIX")}
                        className={`py-3 px-2 rounded-xl font-display font-bold text-[10px] sm:text-xs uppercase tracking-tight border transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer focus:outline-none ${
                          formaPagamento === "PIX"
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100"
                        }`}
                      >
                        <Landmark className="w-4 h-4" />
                        <span>PIX</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormaPagamento("Cartao")}
                        className={`py-3 px-2 rounded-xl font-display font-bold text-[10px] sm:text-xs uppercase tracking-tight border transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer focus:outline-none ${
                          formaPagamento === "Cartao"
                            ? "bg-blue-600 border-blue-600 text-white"
                            : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100"
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Cartão</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormaPagamento("Dinheiro")}
                        className={`py-3 px-2 rounded-xl font-display font-bold text-[10px] sm:text-xs uppercase tracking-tight border transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer focus:outline-none ${
                          formaPagamento === "Dinheiro"
                            ? "bg-amber-500 border-amber-500 text-white"
                            : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100"
                        }`}
                      >
                        <Wallet className="w-4 h-4" />
                        <span>Dinheiro</span>
                      </button>
                    </div>

                    {formaPagamento === "Dinheiro" && (
                      <div className="pt-2 animate-fadeIn">
                        <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500 mb-1">
                          Precisa de troco para quanto? (Opcional)
                        </label>
                        <input
                          type="text"
                          value={trocoPara}
                          onChange={(e) => setTrocoPara(e.target.value)}
                          placeholder="Ex: R$ 50 ou R$ 100"
                          className="w-full bg-neutral-50 text-neutral-900 border border-neutral-200 rounded-xl py-2 px-3 text-sm focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all font-sans"
                        />
                      </div>
                    )}
                  </div>

                  {/* Summary Review */}
                  <div className="p-3 bg-neutral-50 border border-neutral-150 rounded-xl flex justify-between items-center text-xs">
                    <span className="text-neutral-500 font-bold font-mono">VALOR DOS ITENS</span>
                    <span className="font-mono font-extrabold text-neutral-800">
                      R$ {totalPrice.toFixed(2)}
                    </span>
                  </div>

                  {formError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-500 font-semibold text-center">
                      ⚠️ {formError}
                    </div>
                  )}

                  {/* Back to step 1 OR submit order buttons */}
                  <div className="space-y-3 pt-2">
                    <button
                      type="submit"
                      className="w-full relative overflow-hidden group bg-brand-primary hover:bg-neutral-800 text-white font-display font-black text-base uppercase py-4 rounded-2xl shadow-xl shadow-brand-primary/20 hover:shadow-brand-primary/35 transition-all text-center flex items-center justify-center gap-2 cursor-pointer focus:outline-none animate-pulse"
                      id="submit-whatsapp-order"
                    >
                      <span className="text-lg">💬</span>
                      <span>Pedir no WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-full flex items-center justify-center gap-2 text-neutral-500 hover:text-neutral-850 font-display font-bold text-xs uppercase cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Voltar para o Carrinho</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
