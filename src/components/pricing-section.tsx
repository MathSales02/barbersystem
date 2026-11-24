"use client";

import { useState } from "react";
import { CheckCircle, Zap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const PERIODS = [
  { key: "mensal",      label: "Mensal",      badge: null },
  { key: "trimestral",  label: "Trimestral",  badge: "Economia" },
  { key: "semestral",   label: "Semestral",   badge: "Desconto" },
  { key: "anual",       label: "Anual",       badge: "Melhor Valor" },
] as const;

export type Period = typeof PERIODS[number]["key"];

export const PLANS = [
  {
    key: "solo",
    name: "Solo",
    desc: "Para o barbeiro autônomo que quer profissionalizar sua agenda.",
    featured: false,
    dailyEquivalent: "R$ 2,33 por dia",
    roi: "1 único corte por mês paga o plano",
    prices: {
      mensal: { display: "R$ 69,90", total: "Cobrado mensalmente", save: null },
      trimestral: { display: "R$ 66,33", total: "R$ 199,00 cobrado a cada 3 meses", save: "Economize R$ 10,70" },
      semestral: { display: "R$ 62,83", total: "R$ 377,00 cobrado a cada 6 meses", save: "Economize R$ 42,40" },
      anual: { display: "R$ 55,91", total: "R$ 671,00 cobrado anualmente", save: "Economize R$ 167,80" },
    },
    features: [
      "1 Barbeiro",
      "Agenda online ilimitada 24h",
      "Link de agendamento exclusivo",
      "Confirmações automáticas básicas",
      "Lembretes e avisos no painel",
    ],
    cta: "Começar Teste Grátis",
  },
  {
    key: "equipe",
    name: "Equipe",
    desc: "Para barbearias com equipe de até 4 profissionais.",
    featured: true,
    dailyEquivalent: "R$ 3,33 por dia",
    roi: "Menos que o valor de 2 cortes por mês para a equipe toda",
    prices: {
      mensal: { display: "R$ 99,90", total: "Cobrado mensalmente", save: null },
      trimestral: { display: "R$ 95,00", total: "R$ 285,00 cobrado a cada 3 meses", save: "Economize R$ 14,70" },
      semestral: { display: "R$ 89,83", total: "R$ 539,00 cobrado a cada 6 meses", save: "Economize R$ 60,40" },
      anual: { display: "R$ 79,91", total: "R$ 959,00 cobrado anualmente", save: "Economize R$ 239,80" },
    },
    features: [
      "Até 4 Barbeiros cadastrados",
      "WhatsApp automático (Lembretes & Faltas)",
      "Painel financeiro e fluxo de caixa",
      "Comissões de barbeiros automáticas",
      "Relatórios de faturamento e desempenho",
    ],
    cta: "Experimentar Plano Equipe",
  },
  {
    key: "pro",
    name: "Pro",
    desc: "Para barbearias consolidadas com automação avançada.",
    featured: false,
    dailyEquivalent: "R$ 4,66 por dia",
    roi: "Custo-benefício otimizado para times maiores",
    prices: {
      mensal: { display: "R$ 139,90", total: "Cobrado mensalmente", save: null },
      trimestral: { display: "R$ 133,00", total: "R$ 399,00 cobrado a cada 3 meses", save: "Economize R$ 20,70" },
      semestral: { display: "R$ 125,83", total: "R$ 755,00 cobrado a cada 6 meses", save: "Economize R$ 84,40" },
      anual: { display: "R$ 111,91", total: "R$ 1.343,00 cobrado anualmente", save: "Economize R$ 335,80" },
    },
    features: [
      "Até 8 Barbeiros cadastrados",
      "Tudo do plano Equipe incluso",
      "CRM de clientes com histórico de compras",
      "Integrações externas e suporte API",
      "Suporte VIP prioritário no WhatsApp",
    ],
    cta: "Experimentar Plano Pro",
  },
  {
    key: "elite",
    name: "Elite",
    desc: "Para redes, franquias e grandes operações multi-unidades.",
    featured: false,
    dailyEquivalent: "R$ 6,33 por dia",
    roi: "Gestão completa para redes e franquias",
    prices: {
      mensal: { display: "R$ 189,90", total: "Cobrado mensalmente", save: null },
      trimestral: { display: "R$ 180,33", total: "R$ 541,00 cobrado a cada 3 meses", save: "Economize R$ 28,70" },
      semestral: { display: "R$ 170,83", total: "R$ 1.025,00 cobrado a cada 6 meses", save: "Economize R$ 114,40" },
      anual: { display: "R$ 151,91", total: "R$ 1.823,00 cobrado anualmente", save: "Economize R$ 455,80" },
    },
    features: [
      "Barbeiros ilimitados no painel",
      "Múltiplas unidades integradas",
      "Tudo do plano Pro incluso",
      "Webhooks & API de dados completa",
      "Gerente de contas exclusivo 24/7",
    ],
    cta: "Experimentar Plano Elite",
  },
] as const;

export function PricingSection() {
  const [period, setPeriod] = useState<Period>("mensal");

  return (
    <section id="planos" className="w-full py-24 relative z-10 scroll-mt-20 border-t border-zinc-200/80 bg-white">
      {/* Decorações sutis de background blur */}
      <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-primary/[0.02] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[300px] h-[300px] bg-zinc-350/[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/[0.04] text-primary text-[11px] font-bold mb-4 shadow-sm">
            Investimento Inteligente
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-zinc-950">
            Planos sob medida para sua barbearia
          </h2>
          <p className="text-zinc-650 text-sm mt-3 font-medium">
            Comece grátis por 7 dias. Não pedimos cartão de crédito para testar.
          </p>
        </div>

        {/* Toggle de período com animações suaves */}
        <div className="flex items-center justify-center mb-16">
          <div className="inline-flex p-1 bg-zinc-100/80 border border-zinc-200 rounded-2xl shadow-sm gap-0.5 backdrop-blur-sm">
            {PERIODS.map((p) => (
              <button
                key={p.key}
                onClick={() => setPeriod(p.key)}
                className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  period === p.key
                    ? "bg-white text-zinc-950 shadow-sm border border-zinc-200/60"
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                {p.label}
                {p.badge && (
                  <span className={`px-1.5 py-0.5 rounded-md text-[8px] font-black tracking-wide uppercase ${
                    period === p.key ? "bg-primary/10 text-primary" : "bg-zinc-200/60 text-zinc-500"
                  }`}>
                    {p.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Planos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {PLANS.map((plan) => {
            const planPrice = plan.prices[period];

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border transition-all duration-300 overflow-hidden ${
                  plan.featured
                    ? "border-primary/50 shadow-lg ring-1 ring-primary/20 scale-[1.02] z-20 bg-white"
                    : "border-zinc-200 hover:border-zinc-350 hover:shadow-md bg-zinc-50/50 hover:bg-white"
                }`}
              >
                {/* Destaque visual no card popular */}
                {plan.featured && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-primary" />
                )}
                {plan.featured && (
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-1 px-2.5 py-0.5 bg-primary text-white text-[9px] font-black uppercase tracking-wider rounded-md shadow-sm">
                    <Zap className="w-2.5 h-2.5 fill-white" />
                    Mais Vendido
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  {/* Nome e descrição */}
                  <h3 className="text-base font-black font-heading text-zinc-950 mb-1">{plan.name}</h3>
                  <p className="text-[11px] text-zinc-500 leading-relaxed font-semibold mb-5">{plan.desc}</p>

                  {/* Preço de Conversão */}
                  <div className="mb-4">
                    {/* Equivalência Diária */}
                    <div className="text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {plan.dailyEquivalent}
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-black text-zinc-950 leading-none tracking-tight">
                        {planPrice.display}
                      </span>
                      <span className="text-xs font-bold text-zinc-500">
                        /mês
                      </span>
                    </div>

                    {/* Preço total e economia */}
                    <div className="mt-2 min-h-[32px] flex flex-col justify-start">
                      <p className="text-[10px] text-zinc-500 font-bold leading-none">
                        {planPrice.total}
                      </p>
                      {planPrice.save && (
                        <p className="text-[10px] text-emerald-600 font-black mt-1 bg-emerald-50 inline-block px-1.5 py-0.5 rounded-md border border-emerald-100 self-start">
                          {planPrice.save}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* ROI Badge */}
                  <div className="bg-zinc-100 border border-zinc-200/80 rounded-xl p-2.5 flex items-center justify-center gap-1.5 mb-5">
                    <Sparkles className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <p className="text-[9px] font-bold text-zinc-650 leading-tight">
                      <span className="text-zinc-900 font-black">{plan.roi}</span>
                    </p>
                  </div>

                  {/* Divisor */}
                  <div className="w-full h-px bg-zinc-200 mb-5" />

                  {/* Features */}
                  <ul className="space-y-3 flex-1 mb-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[12px] text-zinc-650 font-medium">
                        <CheckCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          plan.featured ? "text-primary" : "text-zinc-400"
                        }`} />
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link href={`/register?role=owner&plan=${plan.key}&period=${period}`}>
                    <Button
                      className={`w-full h-11 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        plan.featured
                          ? "bg-primary hover:bg-primary/95 text-white shadow-[0_3px_10px_rgba(220,38,38,0.2)]"
                          : "bg-zinc-950 hover:bg-zinc-900 text-white"
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rodapé da seção */}
        <div className="text-center mt-10 max-w-lg mx-auto">
          <p className="text-[11px] text-zinc-500 font-bold">
            Todos os planos incluem 7 dias de teste totalmente gratuito · Cancele a qualquer momento com 1 clique · Suporte humanizado em português do Brasil
          </p>
        </div>
      </div>
    </section>
  );
}
