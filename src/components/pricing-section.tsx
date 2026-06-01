"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const PERIODS = [
  { key: "mensal",      label: "Mensal",      badge: null },
  { key: "trimestral", label: "Trimestral",  badge: "-5%" },
  { key: "semestral",  label: "Semestral",   badge: "-10%" },
  { key: "anual",      label: "Anual",       badge: "-20%" },
] as const;

type Period = typeof PERIODS[number]["key"];

const PLANS = [
  {
    name: "Solo",
    desc: "Para o barbeiro autônomo que quer profissionalizar sua agenda.",
    featured: false,
    prices: { mensal: "R$ 69,90", trimestral: "R$ 199,00", semestral: "R$ 377,00", anual: "R$ 671,00" },
    features: [
      "1 Barbeiro",
      "Agenda online ilimitada",
      "Link de agendamento exclusivo",
      "Notificações básicas",
    ],
    cta: "Começar grátis",
    href: "/register",
  },
  {
    name: "Equipe",
    desc: "Para barbearias com equipe de até 4 profissionais.",
    featured: true,
    prices: { mensal: "R$ 99,90", trimestral: "R$ 285,00", semestral: "R$ 539,00", anual: "R$ 959,00" },
    features: [
      "Até 4 Barbeiros",
      "WhatsApp automático",
      "Painel financeiro completo",
      "Comissões automáticas",
      "Relatórios de desempenho",
    ],
    cta: "Ativar Plano Equipe",
    href: "/register",
  },
  {
    name: "Pro",
    desc: "Para barbearias consolidadas com automação avançada.",
    featured: false,
    prices: { mensal: "R$ 139,90", trimestral: "R$ 399,00", semestral: "R$ 755,00", anual: "R$ 1.343,00" },
    features: [
      "Até 8 Barbeiros",
      "Tudo do Equipe",
      "CRM de clientes avançado",
      "Integrações via API",
      "Suporte prioritário",
    ],
    cta: "Ativar Plano Pro",
    href: "/register",
  },
  {
    name: "Elite",
    desc: "Para redes, franquias e grandes operações multi-unidade.",
    featured: false,
    prices: { mensal: "R$ 189,90", trimestral: "R$ 541,00", semestral: "R$ 1.025,00", anual: "R$ 1.823,00" },
    features: [
      "Barbeiros ilimitados",
      "Múltiplas unidades",
      "Tudo do Pro",
      "Webhooks & API completa",
      "Suporte 24/7 dedicado",
    ],
    cta: "Contatar Vendas",
    href: "/register",
  },
] as const;

export function PricingSection() {
  const [period, setPeriod] = useState<Period>("mensal");

  return (
    <section id="planos" className="w-full py-24 relative z-10 scroll-mt-20">
      {/* Fundo branco leitoso com blur */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-2xl border-y border-zinc-200/80 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/25 bg-primary/[0.08] text-primary text-[11px] font-semibold mb-4">
            Preços transparentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900">
            Planos para toda barbearia
          </h2>
          <p className="text-zinc-500 text-sm mt-3">
            Comece grátis por 7 dias. Sem cartão de crédito.
          </p>
        </div>

        {/* Toggle de período */}
        <div className="flex items-center justify-center mb-12">
          <div className="inline-flex p-1 bg-zinc-100 border border-zinc-200 rounded-xl shadow-sm gap-0.5">
            {PERIODS.map((p) => (
              <button
                key={p.key}
                onClick={() => setPeriod(p.key)}
                className={`relative px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  period === p.key
                    ? "bg-white text-zinc-900 shadow-sm border border-zinc-200/80"
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                {p.label}
                {p.badge && (
                  <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                    period === p.key ? "bg-emerald-100 text-emerald-700" : "bg-zinc-200 text-zinc-500"
                  }`}>
                    {p.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Planos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border transition-all duration-200 overflow-hidden ${
                plan.featured
                  ? "border-primary/40 shadow-[0_0_40px_rgba(220,38,38,0.12)] ring-1 ring-primary/20"
                  : "border-zinc-200 hover:border-zinc-300 hover:shadow-md"
              } bg-white/80 backdrop-blur-xl`}
            >
              {/* Linha de destaque no topo do card popular */}
              {plan.featured && (
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
              )}
              {plan.featured && (
                <div className="absolute top-3 right-3 px-2 py-0.5 bg-primary text-white text-[9px] font-bold uppercase tracking-wider rounded-full shadow-[0_0_10px_rgba(220,38,38,0.35)]">
                  Popular
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                {/* Nome e descrição */}
                <h3 className="text-base font-bold font-heading text-zinc-900 mb-1">{plan.name}</h3>
                <p className="text-[11px] text-zinc-500 leading-relaxed mb-5">{plan.desc}</p>

                {/* Preço */}
                <div className="mb-5">
                  <div className="flex items-end gap-1">
                    <span className="text-3xl font-bold text-zinc-900 leading-none">
                      {plan.prices[period]}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1">
                    {period === "mensal" ? "por mês" :
                     period === "trimestral" ? "a cada 3 meses" :
                     period === "semestral" ? "a cada 6 meses" : "por ano"}
                  </p>
                </div>

                {/* Divisor */}
                <div className="w-full h-px bg-zinc-100 mb-5" />

                {/* Features */}
                <ul className="space-y-2.5 flex-1 mb-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-[12px] text-zinc-600">
                      <CheckCircle className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${
                        plan.featured ? "text-primary" : "text-zinc-400"
                      }`} />
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link href={plan.href}>
                  <Button
                    className={`w-full h-10 rounded-xl text-xs font-bold transition-all ${
                      plan.featured
                        ? "bg-primary hover:bg-primary/90 text-white shadow-[0_0_16px_rgba(220,38,38,0.25)]"
                        : "bg-zinc-900 hover:bg-zinc-800 text-white"
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Rodapé da seção */}
        <p className="text-center text-[11px] text-zinc-400 mt-8">
          Todos os planos incluem 7 dias de teste gratuito · Cancele quando quiser · Suporte em português
        </p>
      </div>
    </section>
  );
}
