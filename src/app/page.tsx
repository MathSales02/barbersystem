import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Scissors,
  Star,
  Zap,
  Shield,
  Smartphone,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  Clock,
  MessageCircle,
  ChevronRight,
  Building2,
} from "lucide-react";
import Link from "next/link";
import { InteractiveDemo } from "@/components/interactive-demo";
import { PricingSection } from "@/components/pricing-section";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start relative overflow-hidden bg-[#f5f5f7] text-zinc-900">

      {/* Glow decorativo sutil no topo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary/[0.06] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-[35%] right-[-8%] w-[450px] h-[450px] bg-primary/[0.04] blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute top-[60%] left-[-5%] w-[300px] h-[300px] bg-zinc-400/[0.08] blur-[120px] rounded-full pointer-events-none" />

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          NAVBAR
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between z-50 absolute top-0 left-0 right-0">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_12px_rgba(220,38,38,0.4)]">
            <Scissors className="w-3.5 h-3.5 text-white rotate-90" />
          </div>
          <span className="font-heading font-bold text-base tracking-tight text-zinc-900">
            BBS
          </span>
        </Link>

        {/* Links centrais (desktop) */}
        <div className="hidden md:flex items-center gap-8 text-xs text-zinc-500">
          <a href="#acesso" className="hover:text-zinc-900 transition-colors">Para quem Ã©</a>
          <a href="#funcionalidades" className="hover:text-zinc-900 transition-colors">Funcionalidades</a>
          <a href="#como-funciona" className="hover:text-zinc-900 transition-colors">Como funciona</a>
          <a href="#planos" className="hover:text-zinc-900 transition-colors">Planos</a>
        </div>

        {/* CTAs da Navbar */}
        <div className="flex gap-3 items-center">
          <Link href="/login" className="text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors hidden sm:inline">
            Entrar
          </Link>
          <Link href="/register">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-lg px-4 py-2 transition-all shadow-[0_0_12px_rgba(220,38,38,0.25)]">
              Teste grÃ¡tis
            </Button>
          </Link>
        </div>
      </nav>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          HERO SECTION
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="w-full max-w-7xl mx-auto px-6 pt-36 pb-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 z-10">

        {/* Coluna Esquerda */}
        <div className="flex-1 flex flex-col items-start gap-6 lg:max-w-[540px]">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-[11px] font-semibold tracking-tight">
            <Star className="w-3 h-3 fill-primary" />
            Plataforma #1 para barbearias profissionais
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold font-heading leading-[1.05] tracking-tight text-white">
            Deixe sua barbearia{" "}
            <span className="text-primary">na rÃ©gua.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-[15px] text-zinc-400 leading-relaxed max-w-md">
            Agendamentos online, WhatsApp automÃ¡tico, controle financeiro, comissÃ£o dos barbeiros e relatÃ³rios completos em uma Ãºnica plataforma.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mt-2">
            <Link href="/register" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto h-12 px-7 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-[0_0_20px_rgba(220,38,38,0.3)]"
              >
                Teste grÃ¡tis por 7 dias
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="#como-funciona" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 px-6 border border-zinc-800 bg-transparent text-zinc-300 hover:bg-zinc-900/60 hover:text-white hover:border-zinc-700 font-semibold rounded-xl transition-all flex items-center justify-center text-sm"
              >
                Ver demonstraÃ§Ã£o
              </Button>
            </a>
          </div>

          {/* Social proof / trust indicators */}
          <div className="flex flex-col gap-2 mt-1">
            {[
              "Sem cartÃ£o de crÃ©dito",
              "ConfiguraÃ§Ã£o em poucos minutos",
              "Suporte especializado",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-[12px] text-zinc-400">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Coluna Direita â€” Dashboard Mockup Premium */}
        <div className="flex-1 w-full max-w-[580px] mx-auto lg:mx-0 relative">
          {/* Glow atrÃ¡s do mockup */}
          <div className="absolute inset-0 -m-4 bg-primary/[0.06] blur-[60px] rounded-3xl pointer-events-none" />

          <div className="relative w-full border border-zinc-800/70 bg-[#0d0d0f] rounded-2xl shadow-2xl overflow-hidden ring-1 ring-white/[0.04]">
            {/* Barra de tÃ­tulo estilo macOS */}
            <div className="w-full h-9 bg-zinc-950 border-b border-zinc-800/60 flex items-center px-4 justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="px-3 py-0.5 rounded bg-zinc-900 border border-zinc-800/40 text-[9px] text-zinc-500 font-mono">
                bbs.com.br/painel
              </div>
              <div className="w-12" />
            </div>

            {/* ConteÃºdo interno do mockup */}
            <div className="p-4 space-y-3">

              {/* Row 1: KPIs */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Faturamento Hoje", value: "R$ 1.840", delta: "+22%", color: "text-emerald-400" },
                  { label: "Atendimentos", value: "14", delta: "realizados", color: "text-zinc-400" },
                  { label: "Ticket MÃ©dio", value: "R$ 131", delta: "+8%", color: "text-emerald-400" },
                ].map((kpi) => (
                  <div key={kpi.label} className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60 flex flex-col gap-0.5">
                    <span className="text-[9px] text-zinc-500 leading-tight">{kpi.label}</span>
                    <span className="text-sm font-bold text-white">{kpi.value}</span>
                    <span className={`text-[9px] font-medium ${kpi.color}`}>{kpi.delta}</span>
                  </div>
                ))}
              </div>

              {/* Row 2: Agenda do Dia + ComissÃµes */}
              <div className="grid grid-cols-5 gap-3">
                {/* Agenda */}
                <div className="col-span-3 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] font-semibold text-zinc-300">Agenda de Hoje</span>
                    <span className="text-[9px] text-primary font-medium">6 jun</span>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { nome: "Mateus O.", servico: "Corte + Barba", hora: "14:30", barbeiro: "Thiago", status: "primary" },
                      { nome: "Bruno S.", servico: "DegradÃª", hora: "15:15", barbeiro: "Lucas", status: "zinc" },
                      { nome: "Rafael M.", servico: "Corte Navalhado", hora: "16:00", barbeiro: "Thiago", status: "zinc" },
                    ].map((item) => (
                      <div key={item.nome} className="flex items-center justify-between p-1.5 rounded-lg bg-zinc-900/60 border border-zinc-800/40">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${item.status === "primary" ? "bg-primary animate-pulse" : "bg-zinc-700"}`} />
                          <div>
                            <p className="text-[10px] font-semibold text-white leading-tight">{item.nome}</p>
                            <p className="text-[8px] text-zinc-500">{item.servico} Â· {item.barbeiro}</p>
                          </div>
                        </div>
                        <span className="text-[9px] text-zinc-400 font-mono bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800/40">{item.hora}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ComissÃµes */}
                <div className="col-span-2 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60 flex flex-col">
                  <span className="text-[10px] font-semibold text-zinc-300 mb-2.5">ComissÃµes</span>
                  <div className="space-y-2 flex-1">
                    {[
                      { nome: "Thiago", perc: "60%", valor: "R$ 612", bar: 78 },
                      { nome: "Lucas", perc: "50%", valor: "R$ 408", bar: 52 },
                    ].map((b) => (
                      <div key={b.nome} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] text-zinc-400">{b.nome} <span className="text-zinc-600">({b.perc})</span></span>
                          <span className="text-[9px] font-semibold text-white">{b.valor}</span>
                        </div>
                        <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-primary/70 rounded-full" style={{ width: `${b.bar}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto pt-2 border-t border-zinc-800/60">
                    <span className="text-[8px] text-zinc-500">Total pago este mÃªs</span>
                    <p className="text-xs font-bold text-white">R$ 1.020,00</p>
                  </div>
                </div>
              </div>

              {/* Row 3: Indicador de WhatsApp + Faturamento Semanal */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[9px] text-zinc-500">WhatsApp AutomÃ¡tico</p>
                    <p className="text-[11px] font-bold text-white">8 lembretes</p>
                    <p className="text-[8px] text-emerald-400">enviados hoje</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-[9px] text-zinc-500">Faturamento Semanal</p>
                    <p className="text-[11px] font-bold text-white">R$ 7.240</p>
                    <p className="text-[8px] text-primary">+18% vs semana passada</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          SEÃ‡ÃƒO: COMO DESEJA ACESSAR O BBS?
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section id="acesso" className="w-full py-20 relative z-10 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white leading-tight">
              Como deseja acessar o{" "}
              <span className="text-primary">BBS</span>?
            </h2>
            <p className="text-zinc-400 text-sm mt-3 max-w-md mx-auto leading-relaxed">
              Uma plataforma completa para proprietÃ¡rios e profissionais de barbearia.
            </p>
          </div>

          {/* Cards de acesso */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Card 1: Tenho uma Barbearia */}
            <Link href="/register?role=owner" className="group block">
              <div className="relative h-full p-8 rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/80 to-[#0d0d0f] hover:border-primary/40 hover:bg-zinc-900/60 transition-all duration-300 overflow-hidden cursor-pointer">

                {/* Glow no hover */}
                <div className="absolute inset-0 bg-primary/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/[0.04] blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Ãcone */}
                <div className="relative w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/15 group-hover:border-primary/35 transition-all duration-300">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>

                {/* ConteÃºdo */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">ðŸ’ˆ</span>
                    <h3 className="text-lg font-bold font-heading text-white group-hover:text-white transition-colors">
                      Tenho uma Barbearia
                    </h3>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-3 mb-6">
                    Gerencie agendamentos, equipe, financeiro, comissÃµes, clientes e relatÃ³rios em uma Ãºnica plataforma.
                  </p>

                  {/* Features resumidas */}
                  <ul className="space-y-2 mb-8">
                    {[
                      "Agenda inteligente com multi-barbeiro",
                      "Controle financeiro e de caixa",
                      "ComissÃµes automÃ¡ticas para a equipe",
                      "Link de agendamento exclusivo para clientes",
                    ].map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-[12px] text-zinc-400">
                        <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* BotÃ£o */}
                  <div className="flex items-center justify-between">
                    <Button className="bg-primary hover:bg-primary/90 text-white text-sm font-bold rounded-xl px-6 h-11 transition-all shadow-[0_0_16px_rgba(220,38,38,0.25)] group-hover:shadow-[0_0_24px_rgba(220,38,38,0.35)]">
                      Criar minha Barbearia
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Card 2: Sou Barbeiro */}
            <Link href="/login?role=barber" className="group block">
              <div className="relative h-full p-8 rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/80 to-[#0d0d0f] hover:border-zinc-600/50 hover:bg-zinc-900/60 transition-all duration-300 overflow-hidden cursor-pointer">

                {/* Glow no hover */}
                <div className="absolute inset-0 bg-zinc-700/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-500/[0.04] blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Ãcone */}
                <div className="relative w-14 h-14 rounded-2xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center mb-6 group-hover:bg-zinc-700/60 group-hover:border-zinc-600/60 transition-all duration-300">
                  <Scissors className="w-6 h-6 text-zinc-300 rotate-90" />
                </div>

                {/* ConteÃºdo */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">âœ‚ï¸</span>
                    <h3 className="text-lg font-bold font-heading text-white group-hover:text-white transition-colors">
                      Sou Barbeiro
                    </h3>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-3 mb-6">
                    Acesse sua agenda, acompanhe seus atendimentos e organize sua rotina profissional.
                  </p>

                  {/* Features resumidas */}
                  <ul className="space-y-2 mb-8">
                    {[
                      "Sua agenda pessoal em tempo real",
                      "HistÃ³rico de atendimentos e clientes",
                      "Acompanhamento das suas comissÃµes",
                      "Acesso via convite do proprietÃ¡rio",
                    ].map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-[12px] text-zinc-400">
                        <CheckCircle className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* BotÃ£o */}
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      className="border-zinc-700 bg-transparent text-zinc-200 hover:bg-zinc-800/60 hover:text-white hover:border-zinc-600 text-sm font-bold rounded-xl px-6 h-11 transition-all"
                    >
                      Entrar como Barbeiro
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-zinc-400 group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                </div>

                {/* Badge de convite */}
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-zinc-800/80 border border-zinc-700/60 text-[9px] font-medium text-zinc-400">
                  Via convite
                </div>
              </div>
            </Link>
          </div>

          {/* Nota sobre clientes */}
          <p className="text-center text-[11px] text-zinc-600 mt-8">
            ðŸ”— Clientes agendam diretamente pelo link da barbearia â€”{" "}
            <span className="text-zinc-500">ex: bbs.com.br/minha-barbearia</span>
            {" "}â€” sem precisar criar conta.
          </p>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          SEÃ‡ÃƒO: FUNCIONALIDADES
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section id="funcionalidades" className="w-full py-20 relative z-10 bg-[#060608] border-y border-zinc-900/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white">
              Tudo para sua barbearia crescer
            </h2>
            <p className="text-zinc-500 text-sm max-w-xl mx-auto mt-3 leading-relaxed">
              Ferramentas profissionais integradas para vocÃª focar no que realmente importa: atender bem e faturar mais.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: MessageCircle,
                title: "WhatsApp AutomÃ¡tico",
                desc: "ConfirmaÃ§Ãµes e lembretes automÃ¡ticos para seus clientes, reduzindo faltas em atÃ© 80%.",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
                border: "border-emerald-500/20",
              },
              {
                icon: DollarSign,
                title: "Controle Financeiro",
                desc: "Fluxo de caixa, entradas, despesas e relatÃ³rios de faturamento sempre atualizados.",
                color: "text-primary",
                bg: "bg-primary/10",
                border: "border-primary/20",
              },
              {
                icon: Users,
                title: "GestÃ£o de Equipe",
                desc: "Cadastre barbeiros, defina percentuais de comissÃ£o e acompanhe a performance de cada um.",
                color: "text-blue-400",
                bg: "bg-blue-500/10",
                border: "border-blue-500/20",
              },
              {
                icon: Calendar,
                title: "Agenda Inteligente",
                desc: "Agendamento online 24h, sem conflito de horÃ¡rios e com visÃ£o clara da agenda do dia.",
                color: "text-violet-400",
                bg: "bg-violet-500/10",
                border: "border-violet-500/20",
              },
              {
                icon: BarChart3,
                title: "RelatÃ³rios Completos",
                desc: "Visualize o desempenho da sua barbearia com relatÃ³rios detalhados por perÃ­odo e barbeiro.",
                color: "text-amber-400",
                bg: "bg-amber-500/10",
                border: "border-amber-500/20",
              },
              {
                icon: Smartphone,
                title: "PÃ¡gina de Agendamento",
                desc: "Seus clientes acessam um link exclusivo da sua barbearia e agendam em segundos.",
                color: "text-cyan-400",
                bg: "bg-cyan-500/10",
                border: "border-cyan-500/20",
              },
            ].map((feature) => (
              <Card
                key={feature.title}
                className="p-5 bg-[#0a0a0c] hover:bg-zinc-900/30 transition-all duration-200 border border-zinc-800/60 rounded-2xl flex flex-col gap-4 hover:border-zinc-700/60 group"
              >
                <div className={`w-10 h-10 rounded-xl ${feature.bg} border ${feature.border} flex items-center justify-center`}>
                  <feature.icon className={`w-5 h-5 ${feature.color}`} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold font-heading text-white mb-1.5 group-hover:text-white transition-colors">{feature.title}</h3>
                  <p className="text-[12px] text-zinc-400 leading-relaxed">{feature.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          SEÃ‡ÃƒO: COMO FUNCIONA
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section id="como-funciona" className="w-full py-20 relative z-10 bg-[#08080a] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading da seÃ§Ã£o */}
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white leading-tight">
              Como funciona o <span className="text-primary">BBS</span>?
            </h2>
            <p className="text-zinc-500 text-sm mt-3 max-w-lg mx-auto">
              Uma experiÃªncia perfeita para quem agenda e para quem atende.
            </p>
          </div>

          {/* Duas colunas: Cliente | Barbeiro */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* â”€â”€ PERSPECTIVA DO CLIENTE â”€â”€ */}
            <div className="group relative bg-zinc-900/40 border border-zinc-800/60 rounded-2xl overflow-hidden hover:border-zinc-700/60 transition-all duration-300">
              {/* Header do painel */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-800/60 bg-zinc-950/60">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Para o Cliente</p>
                  <p className="text-[10px] text-zinc-500">Agendamento simples, sem cadastro</p>
                </div>
                <div className="ml-auto px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-semibold text-emerald-400">
                  Link exclusivo
                </div>
              </div>

              {/* Passos do cliente */}
              <div className="p-5 space-y-3">
                {[
                  {
                    num: "1",
                    icon: "ðŸ”—",
                    title: "Recebe o link da barbearia",
                    desc: "O proprietÃ¡rio compartilha um link exclusivo (ex: bbs.com.br/sua-barbearia) via WhatsApp, Instagram ou cartÃ£o de visita.",
                    bg: "bg-emerald-500/8 border-emerald-500/15",
                  },
                  {
                    num: "2",
                    icon: "âœ‚ï¸",
                    title: "Escolhe serviÃ§o, barbeiro e horÃ¡rio",
                    desc: "Interface rÃ¡pida com disponibilidade em tempo real. Sem app, sem cadastro obrigatÃ³rio.",
                    bg: "bg-zinc-800/40 border-zinc-700/30",
                  },
                  {
                    num: "3",
                    icon: "âœ…",
                    title: "Confirma e pronto",
                    desc: "Recebe confirmaÃ§Ã£o imediata e lembretes automÃ¡ticos via WhatsApp antes do horÃ¡rio.",
                    bg: "bg-zinc-800/40 border-zinc-700/30",
                  },
                ].map((step) => (
                  <div key={step.num} className={`flex gap-4 p-4 rounded-xl border ${step.bg} transition-all`}>
                    <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-zinc-900/60 border border-zinc-800/60 flex items-center justify-center text-sm">
                      {step.icon}
                    </div>
                    <div>
                      <h4 className="text-[12px] font-bold text-white mb-0.5">{step.title}</h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}

                {/* Mini mockup: tela de agendamento do cliente */}
                <div className="mt-4 rounded-xl bg-zinc-950 border border-zinc-800/60 overflow-hidden">
                  <div className="h-7 bg-zinc-900 border-b border-zinc-800/60 flex items-center px-3 gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-zinc-700" />
                    <div className="w-2 h-2 rounded-full bg-zinc-700" />
                    <div className="w-2 h-2 rounded-full bg-zinc-700" />
                    <span className="ml-2 text-[8px] text-zinc-600 font-mono">bbs.com.br/barber-do-joao</span>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center mx-auto mb-1.5">
                        <Scissors className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-[11px] font-bold text-white">Barbearia do JoÃ£o</p>
                      <p className="text-[9px] text-zinc-500">Escolha seu serviÃ§o</p>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {["Corte R$ 35", "Barba R$ 25", "Combo R$ 55", "Navalhado R$ 45"].map((s, i) => (
                        <div key={s} className={`p-2 rounded-lg border text-center text-[9px] font-medium ${i === 0 ? "bg-primary/15 border-primary/30 text-primary" : "bg-zinc-900/60 border-zinc-800/40 text-zinc-400"}`}>
                          {s}
                        </div>
                      ))}
                    </div>
                    <div className="pt-1">
                      <p className="text-[9px] text-zinc-500 mb-1.5">HorÃ¡rios disponÃ­veis â€” 06/06</p>
                      <div className="flex gap-1 flex-wrap">
                        {["09:00", "10:30", "14:00", "15:30", "17:00"].map((h, i) => (
                          <span key={h} className={`px-2 py-0.5 rounded-md text-[9px] font-mono border ${i === 2 ? "bg-primary text-white border-primary" : "bg-zinc-900 text-zinc-400 border-zinc-800"}`}>{h}</span>
                        ))}
                      </div>
                    </div>
                    <button className="w-full py-2 rounded-lg bg-primary text-white text-[10px] font-bold shadow-[0_0_12px_rgba(220,38,38,0.2)]">
                      Confirmar Agendamento
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* â”€â”€ PERSPECTIVA DO BARBEIRO â”€â”€ */}
            <div className="group relative bg-zinc-900/40 border border-zinc-800/60 rounded-2xl overflow-hidden hover:border-zinc-700/60 transition-all duration-300">
              {/* Header do painel */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-800/60 bg-zinc-950/60">
                <div className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
                  <Scissors className="w-4 h-4 text-primary rotate-90" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Para o Barbeiro</p>
                  <p className="text-[10px] text-zinc-500">Painel profissional completo</p>
                </div>
                <div className="ml-auto px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-semibold text-primary">
                  Tempo real
                </div>
              </div>

              {/* Passos do barbeiro */}
              <div className="p-5 space-y-3">
                {[
                  {
                    num: "1",
                    icon: "ðŸ“²",
                    title: "Recebe o agendamento na hora",
                    desc: "Cada novo agendamento aparece imediatamente no painel. Sem planilha, sem anotaÃ§Ã£o manual.",
                    bg: "bg-primary/8 border-primary/15",
                  },
                  {
                    num: "2",
                    icon: "ðŸ“…",
                    title: "Visualiza sua agenda do dia",
                    desc: "Veja todos os seus atendimentos em ordem cronolÃ³gica com nome do cliente, serviÃ§o e horÃ¡rio.",
                    bg: "bg-zinc-800/40 border-zinc-700/30",
                  },
                  {
                    num: "3",
                    icon: "ðŸ’°",
                    title: "Acompanha suas comissÃµes",
                    desc: "Sua comissÃ£o Ã© calculada automaticamente em cada atendimento. TransparÃªncia total com o proprietÃ¡rio.",
                    bg: "bg-zinc-800/40 border-zinc-700/30",
                  },
                ].map((step) => (
                  <div key={step.num} className={`flex gap-4 p-4 rounded-xl border ${step.bg} transition-all`}>
                    <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-zinc-900/60 border border-zinc-800/60 flex items-center justify-center text-sm">
                      {step.icon}
                    </div>
                    <div>
                      <h4 className="text-[12px] font-bold text-white mb-0.5">{step.title}</h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}

                {/* Mini mockup: painel do barbeiro */}
                <div className="mt-4 rounded-xl bg-zinc-950 border border-zinc-800/60 overflow-hidden">
                  <div className="h-7 bg-zinc-900 border-b border-zinc-800/60 flex items-center px-3 justify-between">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-zinc-700" />
                      <div className="w-2 h-2 rounded-full bg-zinc-700" />
                      <div className="w-2 h-2 rounded-full bg-zinc-700" />
                    </div>
                    <span className="text-[8px] text-zinc-600 font-mono">bbs.com.br/painel</span>
                    <div className="w-12" />
                  </div>
                  <div className="p-4 space-y-3">
                    {/* KPIs rÃ¡pidos */}
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "Hoje", value: "8 cortes", color: "text-white" },
                        { label: "Faturado", value: "R$ 320", color: "text-emerald-400" },
                        { label: "ComissÃ£o", value: "R$ 192", color: "text-primary" },
                      ].map((k) => (
                        <div key={k.label} className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/40 text-center">
                          <p className="text-[8px] text-zinc-500">{k.label}</p>
                          <p className={`text-[10px] font-bold ${k.color}`}>{k.value}</p>
                        </div>
                      ))}
                    </div>
                    {/* PrÃ³ximos atendimentos */}
                    <div>
                      <p className="text-[9px] text-zinc-500 font-semibold mb-2">PrÃ³ximos Atendimentos</p>
                      <div className="space-y-1.5">
                        {[
                          { nome: "Carlos M.", servico: "Corte + Barba", hora: "14:30", active: true },
                          { nome: "Pedro A.", servico: "DegradÃª", hora: "15:30", active: false },
                          { nome: "Lucas R.", servico: "Navalhado", hora: "16:30", active: false },
                        ].map((a) => (
                          <div key={a.nome} className={`flex items-center justify-between p-2 rounded-lg border ${a.active ? "bg-primary/10 border-primary/25" : "bg-zinc-900/40 border-zinc-800/40"}`}>
                            <div className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${a.active ? "bg-primary animate-pulse" : "bg-zinc-700"}`} />
                              <div>
                                <p className="text-[10px] font-semibold text-white leading-tight">{a.nome}</p>
                                <p className="text-[8px] text-zinc-500">{a.servico}</p>
                              </div>
                            </div>
                            <span className="text-[9px] font-mono text-zinc-400 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800/40">{a.hora}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA centralizado */}
          <div className="text-center mt-10">
            <Link href="/barbearias">
              <Button
                variant="outline"
                className="border-zinc-800 hover:bg-zinc-900 text-zinc-300 hover:text-white flex items-center gap-2 transition-colors text-xs h-10 px-5 rounded-xl mx-auto"
              >
                <Calendar className="w-3.5 h-3.5" />
                Ver Barbearias Ativas
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          SEÃ‡ÃƒO: PLANOS
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <PricingSection />

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          FOOTER
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <footer className="w-full border-t border-zinc-200/80 bg-white/60 backdrop-blur-xl py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_8px_rgba(220,38,38,0.35)]">
              <Scissors className="w-3 h-3 text-white rotate-90" />
            </div>
            <span className="font-heading font-semibold text-sm text-zinc-800">BBS</span>
          </Link>

          <div className="flex items-center gap-6 text-xs">
            <Link href="/barbearias" className="text-zinc-500 hover:text-zinc-800 transition-colors">Agendar</Link>
            <Link href="/login" className="text-zinc-500 hover:text-zinc-800 transition-colors">Entrar</Link>
            <Link href="/register" className="text-zinc-500 hover:text-zinc-800 transition-colors">Cadastrar Barbearia</Link>
          </div>

          <div className="text-zinc-400 text-[10px] flex flex-col md:items-end gap-0.5 text-center md:text-right">
            <span>Â© {new Date().getFullYear()} BBS. Todos os direitos reservados.</span>
            <span>Desenvolvido pela <span className="text-zinc-500 font-medium">AgÃªncia Dump</span></span>
          </div>
        </div>
      </footer>
    </main>
  );
}
