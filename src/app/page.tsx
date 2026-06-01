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

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start relative overflow-hidden bg-[#08080a] text-zinc-100">

      {/* Glow decorativo sutil no topo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/[0.04] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] bg-primary/[0.03] blur-[160px] rounded-full pointer-events-none" />

      {/* ════════════════════════════════════════
          NAVBAR
      ════════════════════════════════════════ */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between z-50 absolute top-0 left-0 right-0">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_12px_rgba(220,38,38,0.4)]">
            <Scissors className="w-3.5 h-3.5 text-white rotate-90" />
          </div>
          <span className="font-heading font-bold text-base tracking-tight text-white">
            NaRegua
          </span>
        </Link>

        {/* Links centrais (desktop) */}
        <div className="hidden md:flex items-center gap-8 text-xs text-zinc-400">
          <a href="#acesso" className="hover:text-white transition-colors">Para quem é</a>
          <a href="#funcionalidades" className="hover:text-white transition-colors">Funcionalidades</a>
          <a href="#como-funciona" className="hover:text-white transition-colors">Como funciona</a>
          <a href="#planos" className="hover:text-white transition-colors">Planos</a>
        </div>

        {/* CTAs da Navbar */}
        <div className="flex gap-3 items-center">
          <Link href="/login" className="text-xs font-medium text-zinc-400 hover:text-white transition-colors hidden sm:inline">
            Entrar
          </Link>
          <Link href="/register">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-lg px-4 py-2 transition-all shadow-[0_0_12px_rgba(220,38,38,0.25)]">
              Teste grátis
            </Button>
          </Link>
        </div>
      </nav>

      {/* ════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════ */}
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
            <span className="text-primary">na régua.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-[15px] text-zinc-400 leading-relaxed max-w-md">
            Agendamentos online, WhatsApp automático, controle financeiro, comissão dos barbeiros e relatórios completos em uma única plataforma.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mt-2">
            <Link href="/register" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto h-12 px-7 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-[0_0_20px_rgba(220,38,38,0.3)]"
              >
                Teste grátis por 7 dias
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="#como-funciona" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 px-6 border border-zinc-800 bg-transparent text-zinc-300 hover:bg-zinc-900/60 hover:text-white hover:border-zinc-700 font-semibold rounded-xl transition-all flex items-center justify-center text-sm"
              >
                Ver demonstração
              </Button>
            </a>
          </div>

          {/* Social proof / trust indicators */}
          <div className="flex flex-col gap-2 mt-1">
            {[
              "Sem cartão de crédito",
              "Configuração em poucos minutos",
              "Suporte especializado",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-[12px] text-zinc-400">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Coluna Direita — Dashboard Mockup Premium */}
        <div className="flex-1 w-full max-w-[580px] mx-auto lg:mx-0 relative">
          {/* Glow atrás do mockup */}
          <div className="absolute inset-0 -m-4 bg-primary/[0.06] blur-[60px] rounded-3xl pointer-events-none" />

          <div className="relative w-full border border-zinc-800/70 bg-[#0d0d0f] rounded-2xl shadow-2xl overflow-hidden ring-1 ring-white/[0.04]">
            {/* Barra de título estilo macOS */}
            <div className="w-full h-9 bg-zinc-950 border-b border-zinc-800/60 flex items-center px-4 justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="px-3 py-0.5 rounded bg-zinc-900 border border-zinc-800/40 text-[9px] text-zinc-500 font-mono">
                naregua.com.br/painel
              </div>
              <div className="w-12" />
            </div>

            {/* Conteúdo interno do mockup */}
            <div className="p-4 space-y-3">

              {/* Row 1: KPIs */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Faturamento Hoje", value: "R$ 1.840", delta: "+22%", color: "text-emerald-400" },
                  { label: "Atendimentos", value: "14", delta: "realizados", color: "text-zinc-400" },
                  { label: "Ticket Médio", value: "R$ 131", delta: "+8%", color: "text-emerald-400" },
                ].map((kpi) => (
                  <div key={kpi.label} className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60 flex flex-col gap-0.5">
                    <span className="text-[9px] text-zinc-500 leading-tight">{kpi.label}</span>
                    <span className="text-sm font-bold text-white">{kpi.value}</span>
                    <span className={`text-[9px] font-medium ${kpi.color}`}>{kpi.delta}</span>
                  </div>
                ))}
              </div>

              {/* Row 2: Agenda do Dia + Comissões */}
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
                      { nome: "Bruno S.", servico: "Degradê", hora: "15:15", barbeiro: "Lucas", status: "zinc" },
                      { nome: "Rafael M.", servico: "Corte Navalhado", hora: "16:00", barbeiro: "Thiago", status: "zinc" },
                    ].map((item) => (
                      <div key={item.nome} className="flex items-center justify-between p-1.5 rounded-lg bg-zinc-900/60 border border-zinc-800/40">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${item.status === "primary" ? "bg-primary animate-pulse" : "bg-zinc-700"}`} />
                          <div>
                            <p className="text-[10px] font-semibold text-white leading-tight">{item.nome}</p>
                            <p className="text-[8px] text-zinc-500">{item.servico} · {item.barbeiro}</p>
                          </div>
                        </div>
                        <span className="text-[9px] text-zinc-400 font-mono bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800/40">{item.hora}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Comissões */}
                <div className="col-span-2 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60 flex flex-col">
                  <span className="text-[10px] font-semibold text-zinc-300 mb-2.5">Comissões</span>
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
                    <span className="text-[8px] text-zinc-500">Total pago este mês</span>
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
                    <p className="text-[9px] text-zinc-500">WhatsApp Automático</p>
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

      {/* ════════════════════════════════════════
          SEÇÃO: COMO DESEJA ACESSAR O NAREGUA?
      ════════════════════════════════════════ */}
      <section id="acesso" className="w-full py-20 relative z-10 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white leading-tight">
              Como deseja acessar o{" "}
              <span className="text-primary">NaRegua</span>?
            </h2>
            <p className="text-zinc-400 text-sm mt-3 max-w-md mx-auto leading-relaxed">
              Uma plataforma completa para proprietários e profissionais de barbearia.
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

                {/* Ícone */}
                <div className="relative w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/15 group-hover:border-primary/35 transition-all duration-300">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>

                {/* Conteúdo */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">💈</span>
                    <h3 className="text-lg font-bold font-heading text-white group-hover:text-white transition-colors">
                      Tenho uma Barbearia
                    </h3>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-3 mb-6">
                    Gerencie agendamentos, equipe, financeiro, comissões, clientes e relatórios em uma única plataforma.
                  </p>

                  {/* Features resumidas */}
                  <ul className="space-y-2 mb-8">
                    {[
                      "Agenda inteligente com multi-barbeiro",
                      "Controle financeiro e de caixa",
                      "Comissões automáticas para a equipe",
                      "Link de agendamento exclusivo para clientes",
                    ].map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-[12px] text-zinc-400">
                        <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* Botão */}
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

                {/* Ícone */}
                <div className="relative w-14 h-14 rounded-2xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center mb-6 group-hover:bg-zinc-700/60 group-hover:border-zinc-600/60 transition-all duration-300">
                  <Scissors className="w-6 h-6 text-zinc-300 rotate-90" />
                </div>

                {/* Conteúdo */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">✂️</span>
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
                      "Histórico de atendimentos e clientes",
                      "Acompanhamento das suas comissões",
                      "Acesso via convite do proprietário",
                    ].map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-[12px] text-zinc-400">
                        <CheckCircle className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* Botão */}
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
            🔗 Clientes agendam diretamente pelo link da barbearia —{" "}
            <span className="text-zinc-500">ex: naregua.com.br/minha-barbearia</span>
            {" "}— sem precisar criar conta.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SEÇÃO: FUNCIONALIDADES
      ════════════════════════════════════════ */}
      <section id="funcionalidades" className="w-full py-20 relative z-10 bg-[#060608] border-y border-zinc-900/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white">
              Tudo para sua barbearia crescer
            </h2>
            <p className="text-zinc-500 text-sm max-w-xl mx-auto mt-3 leading-relaxed">
              Ferramentas profissionais integradas para você focar no que realmente importa: atender bem e faturar mais.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: MessageCircle,
                title: "WhatsApp Automático",
                desc: "Confirmações e lembretes automáticos para seus clientes, reduzindo faltas em até 80%.",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
                border: "border-emerald-500/20",
              },
              {
                icon: DollarSign,
                title: "Controle Financeiro",
                desc: "Fluxo de caixa, entradas, despesas e relatórios de faturamento sempre atualizados.",
                color: "text-primary",
                bg: "bg-primary/10",
                border: "border-primary/20",
              },
              {
                icon: Users,
                title: "Gestão de Equipe",
                desc: "Cadastre barbeiros, defina percentuais de comissão e acompanhe a performance de cada um.",
                color: "text-blue-400",
                bg: "bg-blue-500/10",
                border: "border-blue-500/20",
              },
              {
                icon: Calendar,
                title: "Agenda Inteligente",
                desc: "Agendamento online 24h, sem conflito de horários e com visão clara da agenda do dia.",
                color: "text-violet-400",
                bg: "bg-violet-500/10",
                border: "border-violet-500/20",
              },
              {
                icon: BarChart3,
                title: "Relatórios Completos",
                desc: "Visualize o desempenho da sua barbearia com relatórios detalhados por período e barbeiro.",
                color: "text-amber-400",
                bg: "bg-amber-500/10",
                border: "border-amber-500/20",
              },
              {
                icon: Smartphone,
                title: "Página de Agendamento",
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

      {/* ════════════════════════════════════════
          SEÇÃO: COMO FUNCIONA
      ════════════════════════════════════════ */}
      <section id="como-funciona" className="w-full py-20 relative z-10 bg-[#08080a] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-10">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white leading-tight">
                  Do cadastro ao{" "}
                  <span className="text-primary">primeiro agendamento</span>{" "}
                  em minutos.
                </h2>
                <p className="text-zinc-500 text-sm mt-3 max-w-md leading-relaxed">
                  Sem complicação técnica. Configure sua barbearia e compartilhe seu link com os clientes.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    step: "01",
                    title: "Cadastre sua barbearia",
                    desc: "Configure serviços, horários e adicione os barbeiros da sua equipe em minutos.",
                  },
                  {
                    step: "02",
                    title: "Compartilhe seu link",
                    desc: "Seus clientes acessam a página de agendamento da sua barbearia e escolhem o horário.",
                  },
                  {
                    step: "03",
                    title: "Gerencie tudo no painel",
                    desc: "A agenda, o financeiro e as comissões são atualizados automaticamente em tempo real.",
                  },
                ].map((s) => (
                  <div key={s.step} className="flex gap-5 group">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl border border-primary/30 bg-primary/10 flex items-center justify-center font-heading font-bold text-xs text-primary">
                      {s.step}
                    </div>
                    <div className="pt-1">
                      <h4 className="text-sm font-semibold font-heading text-white mb-1">{s.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/barbearias" className="inline-block">
                <Button
                  variant="outline"
                  className="border-zinc-800 hover:bg-zinc-900 text-zinc-300 hover:text-white flex items-center gap-2 transition-colors text-xs h-10 px-5 rounded-xl"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Ver Barbearias Ativas
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>

            <div className="flex-1 w-full flex justify-center">
              <InteractiveDemo />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SEÇÃO: PLANOS
      ════════════════════════════════════════ */}
      <section id="planos" className="w-full py-20 relative z-10 bg-[#060608] border-t border-zinc-900/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white">Planos para toda barbearia</h2>
            <p className="text-zinc-500 text-sm mt-3">Comece grátis por 7 dias. Sem cartão de crédito.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">

            {/* Starter */}
            <Card className="p-6 bg-[#0a0a0c] border border-zinc-800/60 flex flex-col hover:border-zinc-700/60 transition-all rounded-2xl">
              <h3 className="text-base font-bold font-heading text-white mb-0.5">Starter</h3>
              <p className="text-[11px] text-zinc-500 mb-5">Para autônomos e novos negócios.</p>
              <div className="text-3xl font-bold mb-5 text-white">
                R$ 49<span className="text-xs text-zinc-500 font-normal">/mês</span>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1 text-[11px] text-zinc-400 border-t border-zinc-800/60 pt-5">
                {["1 Barbeiro cadastrado", "Agendamentos ilimitados", "Link de agendamento exclusivo", "Controle básico de agenda"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button variant="outline" className="w-full border-zinc-800 hover:bg-zinc-900 transition-colors text-xs h-10 rounded-xl">
                  Começar Teste Grátis
                </Button>
              </Link>
            </Card>

            {/* Pro (destaque) */}
            <Card className="p-6 bg-[#0a0a0c] border-2 border-primary/40 relative flex flex-col rounded-2xl shadow-[0_0_40px_rgba(220,38,38,0.1)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-[0_0_12px_rgba(220,38,38,0.4)]">
                Mais popular
              </div>
              <h3 className="text-base font-bold font-heading text-white mb-0.5">Pro</h3>
              <p className="text-[11px] text-zinc-500 mb-5">Para barbearias que buscam automação completa.</p>
              <div className="text-3xl font-bold mb-5 text-white">
                R$ 99<span className="text-xs text-zinc-500 font-normal">/mês</span>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1 text-[11px] text-zinc-300 border-t border-zinc-800/60 pt-5">
                {[
                  "Até 5 Barbeiros cadastrados",
                  "Lembretes via WhatsApp",
                  "Painel Financeiro Completo",
                  "Comissões automáticas",
                  "Relatórios de desempenho",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white transition-colors text-xs font-bold h-10 rounded-xl shadow-[0_0_16px_rgba(220,38,38,0.25)]">
                  Ativar Plano Pro
                </Button>
              </Link>
            </Card>

            {/* Elite */}
            <Card className="p-6 bg-[#0a0a0c] border border-zinc-800/60 flex flex-col hover:border-zinc-700/60 transition-all rounded-2xl">
              <h3 className="text-base font-bold font-heading text-white mb-0.5">Elite</h3>
              <p className="text-[11px] text-zinc-500 mb-5">Para redes, franquias e grandes operações.</p>
              <div className="text-3xl font-bold mb-5 text-white">
                R$ 199<span className="text-xs text-zinc-500 font-normal">/mês</span>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1 text-[11px] text-zinc-400 border-t border-zinc-800/60 pt-5">
                {["Múltiplas unidades", "Barbeiros ilimitados", "API & Webhooks", "Suporte prioritário 24/7"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button variant="outline" className="w-full border-zinc-800 hover:bg-zinc-900 transition-colors text-xs h-10 rounded-xl">
                  Contatar Vendas
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════ */}
      <footer className="w-full border-t border-zinc-900/80 bg-[#08080a] py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_8px_rgba(220,38,38,0.35)]">
              <Scissors className="w-3 h-3 text-white rotate-90" />
            </div>
            <span className="font-heading font-semibold text-sm text-white">NaRegua</span>
          </Link>

          <div className="flex items-center gap-6 text-xs">
            <Link href="/barbearias" className="text-zinc-500 hover:text-zinc-300 transition-colors">Agendar</Link>
            <Link href="/login" className="text-zinc-500 hover:text-zinc-300 transition-colors">Entrar</Link>
            <Link href="/register" className="text-zinc-500 hover:text-zinc-300 transition-colors">Cadastrar Barbearia</Link>
          </div>

          <div className="text-zinc-600 text-[10px] flex flex-col md:items-end gap-0.5 text-center md:text-right">
            <span>© {new Date().getFullYear()} NaRegua. Todos os direitos reservados.</span>
            <span>Desenvolvido pela <span className="text-zinc-400 font-medium">Agência Dump</span></span>
          </div>
        </div>
      </footer>
    </main>
  );
}
