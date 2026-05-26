import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calendar, CheckCircle, Clock, LogIn, Scissors, Star, Zap, Shield, Smartphone } from "lucide-react";
import Link from "next/link";
import { InteractiveDemo } from "@/components/interactive-demo";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start relative overflow-hidden bg-[#070708]">
      {/* Background Glows Sofisticados */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-zinc-800/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Navbar Premium */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-8 flex items-center justify-between z-50 absolute top-0 left-0 right-0">
        <Link href="/" className="font-heading font-bold text-2xl tracking-tighter text-gradient flex items-center gap-2">
          <Scissors className="w-6 h-6 text-[#D4AF37] rotate-90" />
          <span>BarberSaaS</span>
        </Link>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-zinc-400 hover:text-white flex items-center gap-2 transition-colors">
              <LogIn className="w-4 h-4" />
              Entrar
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="primary" className="shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)] transition-all">
              Começar Agora
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section B2B */}
      <section className="w-full max-w-7xl mx-auto px-6 pt-36 pb-24 flex flex-col lg:flex-row items-center gap-16 z-10">
        <div className="flex-1 flex flex-col items-start gap-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-[#D4AF37]/25 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
            A escolha inteligente para barbearias de alto padrão
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-heading leading-[1.05] tracking-tight text-white">
            Gestão & Agendamento <br />
            <span className="text-gradient font-extrabold">Exclusivo</span> <br />
            para seu negócio.
          </h1>
          
          <p className="text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed">
            Otimize a agenda dos seus profissionais, acabe com as faltas enviando lembretes automatizados via WhatsApp e ofereça um painel financeiro B2B completo. Tudo sob a marca da sua barbearia.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4 w-full sm:w-auto">
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" variant="primary" className="w-full sm:w-auto h-14 px-8 text-base font-bold rounded-full shadow-[0_0_30px_rgba(212,175,55,0.25)] hover:shadow-[0_0_40px_rgba(212,175,55,0.35)] transition-all">
                Credenciar minha barbearia
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="#como-funciona" className="w-full sm:w-auto">
              <Button size="lg" variant="glass" className="w-full sm:w-auto h-14 px-8 text-base font-bold rounded-full border-white/5 hover:bg-white/10 transition-colors">
                Ver demonstração
              </Button>
            </Link>
          </div>
          
          <div className="flex items-center gap-6 text-xs text-zinc-500 mt-2">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Teste grátis por 7 dias
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Sem taxa de adesão
            </div>
          </div>
        </div>

        {/* Hero Mockup */}
        <div className="flex-1 w-full relative mt-12 lg:mt-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/5 to-transparent rounded-2xl blur-3xl" />
          <Card className="relative w-full aspect-[4/3] p-0 overflow-hidden border-white/5 shadow-2xl bg-black/40 backdrop-blur-2xl">
            <div className="w-full h-12 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-zinc-500">barbersaas.com/donna-mafia</span>
            </div>
            <div className="p-8 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <h3 className="font-heading text-xl font-bold text-white">Agenda do Dia</h3>
                  <p className="text-xs text-zinc-500">3 agendamentos confirmados hoje</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                {[
                  { nome: "João Silva", servico: "Corte Degradê", hora: "10:00" },
                  { nome: "Pedro Costa", servico: "Barba Completa", hora: "11:30" },
                  { nome: "Carlos Lima", servico: "Corte + Barba", hora: "13:00" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/20 transition-all cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-xs font-bold text-[#D4AF37]">
                        {item.nome.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-xs text-white">{item.nome}</span>
                        <span className="text-[10px] text-zinc-500">{item.servico}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#D4AF37] font-semibold text-xs">
                      <Clock className="w-3.5 h-3.5" /> {item.hora}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Features / Benefícios B2B */}
      <section className="w-full py-24 relative z-10 bg-[#0c0c0e] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-white">
              Tudo para gerenciar sua barbearia
            </h2>
            <p className="text-zinc-500 text-base md:text-lg max-w-2xl mx-auto mt-2">
              Substitua planilhas e apps amadores por um ecossistema B2B completo, projetado para otimizar seus custos e alavancar o faturamento.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Lembretes via WhatsApp", desc: "Reduza faltas e esquecimentos em até 80% enviando confirmações e lembretes automáticos diretamente ao celular do cliente." },
              { icon: Shield, title: "Gestão Financeira & Comissões", desc: "Controle de fluxo de caixa, relatórios de faturamento e cálculo automatizado de comissão dos barbeiros em tempo real." },
              { icon: Smartphone, title: "Página de Agendamento B2B", desc: "Forneça aos seus clientes um link de reservas rápido e premium, com layout integrado à agenda da sua equipe." }
            ].map((feature, i) => (
              <Card key={i} className="p-8 bg-black/40 hover:bg-white/5 transition-all border-white/5 hover:border-[#D4AF37]/20 rounded-2xl flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="text-lg font-bold font-heading text-white mt-2">{feature.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona — ÂNCORA #como-funciona */}
      <section id="como-funciona" className="w-full py-24 relative z-10 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-12">
              <h2 className="text-3xl md:text-5xl font-bold font-heading text-white">
                A experiência perfeita <br/>
                <span className="text-gradient">para sua operação.</span>
              </h2>
              <div className="space-y-8">
                {[
                  { step: 1, title: "Seus clientes acessam", desc: "Eles visualizam os serviços, barbeiros e horários em uma interface de carregamento instantâneo." },
                  { step: 2, title: "O agendamento cai no painel", desc: "A agenda de sua equipe é atualizada em tempo real no seu painel, sem conflitos ou duplicidade de horários." },
                  { step: 3, title: "WhatsApp é disparado", desc: "O sistema confirma o horário com o cliente e programa lembretes periódicos para maximizar a retenção." }
                ].map((s, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center font-heading font-bold text-sm text-[#D4AF37]">
                      {s.step}
                    </div>
                    <div>
                      <h4 className="text-base font-bold font-heading text-white mb-1">{s.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/barbearias">
                <Button variant="outline" className="border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center gap-2 transition-colors">
                  <Calendar className="w-4 h-4" />
                  Ver Barbearias Ativas
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="flex-1 w-full flex justify-center">
              <InteractiveDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Planos B2B */}
      <section className="w-full py-24 relative z-10 bg-[#0c0c0e] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-white">Licenças de Uso para Barbearias</h2>
            <p className="text-zinc-500 text-base md:text-lg mt-2">Escolha o plano ideal para gerenciar sua equipe e automatizar seu estabelecimento.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Starter B2B */}
            <Card className="p-8 bg-black/40 border-white/5 flex flex-col hover:border-[#D4AF37]/10 transition-all rounded-2xl">
              <h3 className="text-xl font-bold font-heading text-white mb-1">Licença Starter</h3>
              <p className="text-xs text-zinc-500 mb-6">Para profissionais autônomos ou novos negócios de estética.</p>
              <div className="text-4xl font-bold mb-6 text-white">R$ 49<span className="text-sm text-zinc-500 font-normal">/mês</span></div>
              
              <ul className="space-y-4 mb-8 flex-1 text-xs text-zinc-400 border-t border-white/5 pt-6">
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> 1 Licença de Estabelecimento</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Até 2 Barbeiros na equipe</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Agendamentos online ilimitados</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Link exclusivo de agendamento</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Notificações básicas por e-mail</li>
              </ul>
              
              <Link href="/register" className="w-full">
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 transition-colors">Começar Teste Grátis</Button>
              </Link>
            </Card>

            {/* Pro - Destaque B2B */}
            <Card className="p-8 bg-black/60 border-[#D4AF37]/50 relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(212,175,55,0.12)] flex flex-col z-10 rounded-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#D4AF37] text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                Recomendado
              </div>
              <h3 className="text-xl font-bold font-heading text-white mb-1">Licença Pro</h3>
              <p className="text-xs text-zinc-500 mb-6">Para barbearias consolidadas que buscam automação e controle.</p>
              <div className="text-4xl font-bold mb-6 text-[#D4AF37]">R$ 99<span className="text-sm text-zinc-500 font-normal">/mês</span></div>
              
              <ul className="space-y-4 mb-8 flex-1 text-xs text-zinc-300 border-t border-white/5 pt-6">
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> 1 Licença de Estabelecimento</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Até 5 Barbeiros na equipe</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Lembretes automáticos via WhatsApp</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Painel Financeiro B2B Completo</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Cálculo automatizado de comissão</li>
              </ul>
              
              <Link href="/register" className="w-full">
                <Button variant="primary" className="w-full shadow-[0_0_20px_rgba(212,175,55,0.2)]">Ativar Licença Pro</Button>
              </Link>
            </Card>

            {/* Elite B2B */}
            <Card className="p-8 bg-black/40 border-white/5 flex flex-col hover:border-[#D4AF37]/10 transition-all rounded-2xl">
              <h3 className="text-xl font-bold font-heading text-white mb-1">Licença Elite</h3>
              <p className="text-xs text-zinc-500 mb-6">Para redes de franquia ou estabelecimentos de alta capacidade.</p>
              <div className="text-4xl font-bold mb-6 text-white">R$ 199<span className="text-sm text-zinc-500 font-normal">/mês</span></div>
              
              <ul className="space-y-4 mb-8 flex-1 text-xs text-zinc-400 border-t border-white/5 pt-6">
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Múltiplas Unidades e Licenças</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Barbeiros e equipe ilimitados</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> API de Integração e Webhooks</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Sincronização Google Agenda (1-way)</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Suporte VIP com gerente de contas</li>
              </ul>
              
              <Link href="/register" className="w-full">
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 transition-colors">Contatar Vendas</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 bg-[#070708] py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="font-heading font-bold text-xl text-gradient">BarberSaaS</Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/barbearias" className="text-zinc-500 hover:text-white transition-colors">Agendar</Link>
            <Link href="/login" className="text-zinc-500 hover:text-white transition-colors">Entrar</Link>
            <Link href="/register" className="text-zinc-500 hover:text-white transition-colors">Cadastrar Barbearia</Link>
          </div>
          <div className="text-zinc-600 text-xs flex flex-col md:items-end gap-1 text-center md:text-right">
            <span>© {new Date().getFullYear()} BarberSaaS. Todos os direitos reservados.</span>
            <span className="text-[10px] text-zinc-500">Desenvolvido pela <span className="text-[#D4AF37] font-semibold">Agência Dump</span></span>
          </div>
        </div>
      </footer>
    </main>
  );
}
