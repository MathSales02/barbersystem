"use client";

import { useState } from "react";
import { Scissors, Calendar, Clock, Check, ArrowLeft, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence, type Variants } from "framer-motion";

type Step = "barbershop" | "service" | "barber" | "time" | "success";

interface Selection {
  barbershop: string;
  service: { name: string; price: number; duration: number } | null;
  barber: { name: string; role: string; rating: number } | null;
  time: string | null;
}

export function InteractiveDemo() {
  const [step, setStep] = useState<Step>("barbershop");
  const [selection, setSelection] = useState<Selection>({
    barbershop: "",
    service: null,
    barber: null,
    time: null,
  });

  const barbershops = [
    { name: "Donna Mafia", slug: "donna-mafia", desc: "Premium Barber & Club" },
    { name: "Barber King", slug: "barber-king", desc: "Clássico e Moderno" },
    { name: "The Fade", slug: "the-fade", desc: "Estilo e Tendência" },
  ];

  const services = [
    { name: "Corte Degradê", price: 50, duration: 30 },
    { name: "Barba Completa", price: 40, duration: 25 },
    { name: "Corte + Barba", price: 80, duration: 50 },
    { name: "Combo Premium", price: 110, duration: 60 },
  ];

  const barbers = [
    { name: "Enzo Rossi", role: "Mestre Barbeiro", rating: 4.9 },
    { name: "Felipe Fade", role: "Especialista em Degradê", rating: 4.8 },
    { name: "Marcus Barber", role: "Estilo Clássico", rating: 4.9 },
  ];

  const times = ["09:00", "10:30", "14:00", "15:30", "17:00"];

  const handleSelectBarbershop = (name: string) => {
    setSelection(prev => ({ ...prev, barbershop: name }));
    setStep("service");
  };

  const handleSelectService = (service: typeof services[0]) => {
    setSelection(prev => ({ ...prev, service }));
    setStep("barber");
  };

  const handleSelectBarber = (barber: typeof barbers[0]) => {
    setSelection(prev => ({ ...prev, barber }));
    setStep("time");
  };

  const handleSelectTime = (time: string) => {
    setSelection(prev => ({ ...prev, time }));
    setStep("success");
  };

  const handleReset = () => {
    setSelection({
      barbershop: "",
      service: null,
      barber: null,
      time: null,
    });
    setStep("barbershop");
  };

  const handleBack = () => {
    if (step === "service") setStep("barbershop");
    if (step === "barber") setStep("service");
    if (step === "time") setStep("barber");
  };

  // Variantes de animação para transições de tela no celular simulado
  const pageVariants: Variants = {
    initial: { opacity: 0, x: 15 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.25, ease: "easeOut" as const } },
    exit: { opacity: 0, x: -15, transition: { duration: 0.2 } }
  };

  return (
    <div className="relative w-full max-w-[320px] aspect-[1/2] flex items-center justify-center">
      {/* Moldura do Smartphone */}
      <div className="relative w-full h-full border-[8px] md:border-[10px] border-zinc-800 rounded-[2.5rem] overflow-hidden bg-zinc-950 shadow-2xl flex flex-col justify-start select-none">
        
        {/* Dynamic Island simulada */}
        <div className="absolute top-0 w-full h-6 bg-zinc-800 flex justify-center rounded-b-2xl z-30">
          <div className="w-16 h-3 bg-black rounded-b-xl" />
        </div>

        {/* Top Header da Simulação */}
        <div className="pt-8 pb-3 px-4 border-b border-white/5 flex items-center gap-2 relative z-20 min-h-[56px] bg-zinc-900/60 backdrop-blur-md">
          {step !== "barbershop" && step !== "success" && (
            <button 
              onClick={handleBack} 
              className="p-1 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
            {step === "barbershop" && "Passo 1: Barbearia"}
            {step === "service" && "Passo 2: Serviço"}
            {step === "barber" && "Passo 3: Profissional"}
            {step === "time" && "Passo 4: Horário"}
            {step === "success" && "Confirmação"}
          </span>
        </div>

        {/* Tela Interna - Scroll do App */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10 scrollbar-none pb-8 bg-zinc-950">
          <AnimatePresence mode="wait">
            
            {/* 1. SELEÇÃO DE BARBEARIA */}
            {step === "barbershop" && (
              <motion.div
                key="step-barbershop"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-3"
              >
                <div className="w-full py-1">
                  <h4 className="text-xs font-bold text-primary flex items-center gap-1.5 font-heading">
                    Escolha uma Barbearia 💈
                  </h4>
                  <p className="text-[9px] text-zinc-500">Selecione para ver a agenda</p>
                </div>
                <div className="space-y-2">
                  {barbershops.map((shop) => (
                    <button
                      key={shop.slug}
                      onClick={() => handleSelectBarbershop(shop.name)}
                      className="w-full text-left p-3 bg-white/5 rounded-xl border border-white/10 hover:border-primary/40 hover:bg-white/10 transition-all flex items-center gap-2 group cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Scissors className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-foreground truncate">{shop.name}</p>
                        <p className="text-[8px] text-zinc-500 truncate">{shop.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 2. SELEÇÃO DE SERVIÇO */}
            {step === "service" && (
              <motion.div
                key="step-service"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-3"
              >
                <div className="w-full py-1">
                  <h4 className="text-xs font-bold text-primary font-heading">
                    Selecione o Serviço ✂️
                  </h4>
                  <p className="text-[9px] text-zinc-500">{selection.barbershop}</p>
                </div>
                <div className="space-y-2">
                  {services.map((service) => (
                    <button
                      key={service.name}
                      onClick={() => handleSelectService(service)}
                      className="w-full text-left p-3 bg-white/5 rounded-xl border border-white/10 hover:border-primary/40 hover:bg-white/10 transition-all flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-foreground truncate">{service.name}</p>
                        <p className="text-[8px] text-zinc-500 truncate">{service.duration} min</p>
                      </div>
                      <span className="text-[10px] font-bold text-primary">R$ {service.price}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 3. SELEÇÃO DE BARBEIRO */}
            {step === "barber" && (
              <motion.div
                key="step-barber"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-3"
              >
                <div className="w-full py-1">
                  <h4 className="text-xs font-bold text-primary font-heading">
                    Escolha o Barbeiro 💈
                  </h4>
                  <p className="text-[9px] text-zinc-500">{selection.service?.name}</p>
                </div>
                <div className="space-y-2">
                  {barbers.map((barber) => (
                    <button
                      key={barber.name}
                      onClick={() => handleSelectBarber(barber)}
                      className="w-full text-left p-3 bg-white/5 rounded-xl border border-white/10 hover:border-primary/40 hover:bg-white/10 transition-all flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-foreground truncate">{barber.name}</p>
                        <p className="text-[8px] text-zinc-500 truncate">{barber.role}</p>
                      </div>
                      <div className="flex items-center gap-0.5 text-primary">
                        <Star className="w-2.5 h-2.5 fill-primary" />
                        <span className="text-[9px] font-bold">{barber.rating}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 4. SELEÇÃO DE HORÁRIO */}
            {step === "time" && (
              <motion.div
                key="step-time"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-3"
              >
                <div className="w-full py-1">
                  <h4 className="text-xs font-bold text-primary font-heading">
                    Escolha um Horário ⏰
                  </h4>
                  <p className="text-[9px] text-zinc-500">Com {selection.barber?.name}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {times.map((time) => (
                    <button
                      key={time}
                      onClick={() => handleSelectTime(time)}
                      className="p-3 bg-white/5 rounded-xl border border-white/10 hover:border-primary/40 hover:bg-white/10 hover:text-primary transition-all text-center text-[10px] font-bold text-foreground flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {time}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 5. SUCESSO DO AGENDAMENTO */}
            {step === "success" && (
              <motion.div
                key="step-success"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 flex flex-col items-center justify-center text-center py-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary flex items-center justify-center text-primary relative">
                  <Check className="w-6 h-6" />
                  <motion.div 
                    className="absolute inset-0 rounded-full border border-primary/50"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-foreground font-heading flex items-center justify-center gap-1.5">
                    Confirmado! <Sparkles className="w-3.5 h-3.5 text-primary" />
                  </h4>
                  <p className="text-[9px] text-zinc-500 mt-0.5">Seu agendamento foi salvo</p>
                </div>

                <div className="w-full p-3 bg-white/5 rounded-xl border border-white/10 text-left space-y-2 text-[9px]">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Barbearia:</span>
                    <span className="font-bold text-foreground">{selection.barbershop}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Serviço:</span>
                    <span className="font-bold text-foreground">{selection.service?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Profissional:</span>
                    <span className="font-bold text-foreground">{selection.barber?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Horário:</span>
                    <span className="font-bold text-primary flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />
                      Hoje às {selection.time}
                    </span>
                  </div>
                </div>

                <Button 
                  onClick={handleReset}
                  className="w-full h-8 text-[9px] bg-primary text-black font-bold hover:bg-primary/95 rounded-lg transition-colors cursor-pointer mt-2"
                >
                  Novo Agendamento
                </Button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
