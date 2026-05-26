"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Scissors, ArrowRight, Calendar, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Barbershop {
  name: string;
  slug: string;
  address: string | null;
}

interface BarbershopsListProps {
  barbershops: Barbershop[];
}

export function BarbershopsList({ barbershops }: BarbershopsListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredShops = barbershops.filter(shop => {
    const term = searchTerm.toLowerCase();
    const nameMatch = shop.name.toLowerCase().includes(term);
    const addressMatch = shop.address?.toLowerCase().includes(term) || false;
    return nameMatch || addressMatch;
  });

  // Framer Motion Variants para animação do Grid e Itens
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.98 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { type: "spring" as const, stiffness: 100, damping: 15 } 
    },
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden pb-20">
      {/* Background Decorativo */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[130px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-primary/5 blur-[130px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-12 relative z-10 space-y-8">
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase">Agendamento Online</span>
            <h1 className="text-3xl md:text-4xl font-bold font-heading mt-1">Escolha uma Barbearia 💈</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Selecione o estabelecimento de sua preferência para agendar um horário.
            </p>
          </div>
          
          <Link href="/meus-agendamentos">
            <Button variant="outline" className="border-white/10 hover:bg-white/5 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Ver Meus Agendamentos
            </Button>
          </Link>
        </div>

        {/* Barra de Pesquisa */}
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar por nome ou endereço..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 bg-black/40 border-white/10 focus-visible:border-primary focus-visible:ring-primary/20 placeholder:text-muted-foreground/60"
          />
        </div>

        {/* Listagem */}
        <AnimatePresence mode="wait">
          {filteredShops.length === 0 ? (
            <motion.div
              key="empty-list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Card className="p-16 text-center border-dashed border-white/10 bg-white/5 backdrop-blur-md rounded-2xl">
                <Scissors className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-1">Nenhuma barbearia encontrada</h3>
                <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                  Não encontramos estabelecimentos com o termo "{searchTerm}". Tente outra palavra-chave!
                </p>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="shops-grid"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {filteredShops.map((shop) => (
                <motion.div
                  key={shop.slug}
                  variants={itemVariants}
                  whileHover={{ y: -3 }}
                  className="group"
                >
                  <Card className="glass-card p-6 rounded-2xl border-white/5 hover:border-primary/30 transition-all flex flex-col justify-between h-full gap-6 shadow-xl relative overflow-hidden">
                    {/* Efeito luminoso no hover do card */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                    <div className="space-y-4 relative z-10">
                      {/* Logo decorativo */}
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center relative overflow-hidden shrink-0">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                          <Scissors className="w-5 h-5 text-primary" />
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                            {shop.name}
                          </h3>
                          {shop.address && (
                            <p className="text-muted-foreground text-xs flex items-center gap-1.5 leading-normal">
                              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                              <span className="line-clamp-2">{shop.address}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-white/5 pt-4 flex items-center justify-between relative z-10">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/60">
                        barbersaas.com/{shop.slug}
                      </span>
                      
                      <Link href={`/${shop.slug}`}>
                        <Button
                          size="sm"
                          variant="primary"
                          className="h-9 px-4 text-xs font-semibold shadow-[0_0_15px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] flex items-center gap-1.5"
                        >
                          Agendar Horário
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
