import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calendar, CheckCircle, Clock, LogIn, Scissors, Star, Zap, Shield, Smartphone } from "lucide-react";
import Link from "next/link";
import { InteractiveDemo } from "@/components/interactive-demo";
import Script from "next/script";
import React from "react";

// Componente Wrapper para renderizar a tag personalizada <model-viewer> sem erros de tipagem do TypeScript
const ModelViewer = ({ src, alt, style, ...rest }: any) => {
  return React.createElement("model-viewer", {
    src,
    alt,
    style,
    "auto-rotate": true,
    "camera-controls": true,
    "interaction-prompt": "none",
    "shadow-intensity": "0.5",
    "exposure": "1.2",
    ...rest
  });
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start relative overflow-hidden bg-[#08080a] text-zinc-100">
      {/* Script do model-viewer para renderização 3D de alta performance */}
      <Script 
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js" 
        type="module" 
        strategy="afterInteractive" 
      />

      {/* Iluminação de Estúdio Suave e Discreta (Sem glows coloridos neon exagerados) */}
      <div className="absolute top-0 left-[15%] w-[70%] h-[350px] bg-zinc-800/[0.03] blur-[140px] rounded-full pointer-events-none" />

      {/* Navbar Minimalista (Estilo Stripe/Linear) */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-50 absolute top-0 left-0 right-0">
        <Link href="/" className="font-heading font-bold text-lg tracking-tight text-white flex items-center gap-2">
          <Scissors className="w-4 h-4 text-primary rotate-90" />
          <span>BarberSaaS</span>
        </Link>
        <div className="flex gap-5 items-center">
          <Link href="/login" className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors">
            Entrar
          </Link>
          <Link href="/register">
            <Button size="sm" className="bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-lg px-4 py-2 transition-all shadow-sm">
              Começar agora
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section B2B (Duas Colunas de Alto Contraste) */}
      <section className="w-full max-w-7xl mx-auto px-6 pt-36 pb-20 flex flex-col lg:flex-row items-center gap-16 z-10">
        {/* Coluna Esquerda: Mensagem e Ação */}
        <div className="flex-1 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800/80 bg-zinc-900/60 text-zinc-400 text-[11px] font-medium tracking-tight">
            <Star className="w-3 h-3 text-zinc-500 fill-zinc-500" />
            Gestão profissional para barbearias de alto padrão
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading leading-[1.08] tracking-tight text-white">
            Controle toda sua <br className="hidden md:block" />
            barbearia em uma <br className="hidden md:block" />
            <span className="text-zinc-400 font-extrabold">única tela</span>.
          </h1>
          
          <p className="text-base text-zinc-400 max-w-md leading-relaxed">
            Agenda, financeiro, equipe e relatórios em tempo real. Aumente o faturamento e reduza faltas com automação integrada de ponta a ponta.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 mt-4 w-full sm:w-auto">
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-12 px-6 bg-white text-black hover:bg-zinc-200 font-bold rounded-lg transition-all flex items-center justify-center gap-2 text-xs shadow-md">
                Começar gratuitamente
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="#como-funciona" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-12 px-6 border border-zinc-800 bg-zinc-900/40 text-white hover:bg-zinc-900/80 hover:border-zinc-700 font-semibold rounded-lg transition-all flex items-center justify-center text-xs">
                Ver demonstração
              </Button>
            </Link>
          </div>
          
          <div className="flex items-center gap-6 text-[11px] text-zinc-500 mt-2">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> Teste grátis por 7 dias
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> Sem taxa de adesão
            </div>
          </div>
        </div>

        {/* Coluna Direita: Mockup do Dashboard Premium */}
        <div className="flex-1 w-full relative mt-8 lg:mt-0 max-w-[550px] lg:max-w-none">
          <div className="relative w-full border border-zinc-800/80 bg-[#09090b] rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl">
            {/* Barra de Janela Estilo macOS */}
            <div className="w-full h-10 border-b border-zinc-850/60 bg-zinc-950 flex items-center px-4 justify-between">
              <div className="flex gap-1.5 items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800/40" />
              </div>
              <div className="px-3 py-0.5 rounded bg-zinc-900 border border-zinc-800/40 text-[9px] text-zinc-500 font-mono tracking-tight select-none">
                barbersaas.com/painel
              </div>
              <div className="w-12 h-2" />
            </div>

            {/* Grid Interno do Dashboard */}
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Faturamento do Dia */}
              <div className="p-4 rounded-lg border border-zinc-850 bg-zinc-900/10 flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Faturamento de Hoje</span>
                  <span className="text-emerald-500 font-semibold text-[10px]">+18.2%</span>
                </div>
                <div className="text-xl font-bold text-white tracking-tight">R$ 1.420,00</div>
                <div className="text-[9px] text-zinc-500 mt-0.5">12 atendimentos concluídos</div>
              </div>

              {/* Card 2: Comissão dos Barbeiros */}
              <div className="p-4 rounded-lg border border-zinc-850 bg-zinc-900/10 flex flex-col gap-1.5">
                <span className="text-[11px] text-zinc-500">Comissões Acumuladas</span>
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-zinc-400">Thiago (60%)</span>
                    <span className="font-semibold text-white">R$ 480,00</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-zinc-400">Lucas (50%)</span>
                    <span className="font-semibold text-white">R$ 310,00</span>
                  </div>
                </div>
              </div>

              {/* Card 3: Próximos Clientes */}
              <div className="p-4 rounded-lg border border-zinc-850 bg-zinc-900/10 flex flex-col gap-2 sm:col-span-2">
                <span className="text-[11px] text-zinc-500 font-medium">Próximos Clientes</span>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center p-2 rounded bg-zinc-900/30 border border-zinc-850/40">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <div className="flex flex-col">
                        <span className="text-[11px] font-semibold text-white">Mateus Oliveira</span>
                        <span className="text-[9px] text-zinc-500">Corte & Barba • Thiago</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900/80 px-1.5 py-0.5 rounded border border-zinc-800/40">14:30</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-zinc-900/30 border border-zinc-850/40">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                      <div className="flex flex-col">
                        <span className="text-[11px] font-semibold text-white">Bruno Siqueira</span>
                        <span className="text-[9px] text-zinc-500">Cabelo Degradê • Lucas</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900/80 px-1.5 py-0.5 rounded border border-zinc-800/40">15:15</span>
                  </div>
                </div>
              </div>

              {/* Card 4: Widget do Poste 3D & Status */}
              <div className="p-4 rounded-lg border border-zinc-850 bg-zinc-900/10 flex items-center justify-between sm:col-span-2 gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">Sincronização 3D Ativa</span>
                  </div>
                  <p className="text-[9px] text-zinc-500 max-w-[220px]">
                    O clássico poste de barbeiro 3D está girando no recepção virtual do estabelecimento.
                  </p>
                </div>
                <div className="w-16 h-16 flex-shrink-0 relative flex items-center justify-center bg-zinc-950 rounded-lg border border-zinc-850/80 overflow-hidden">
                  <ModelViewer
                    src="/barbers_pole.glb"
                    alt="Barber Pole 3D"
                    style={{ width: '100px', height: '100px', zIndex: 10, cursor: 'grab' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 2: Features / Benefícios B2B (Estilo Clean) */}
      <section className="w-full py-20 relative z-10 bg-[#050507] border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white">
              Tudo para gerenciar sua barbearia
            </h2>
            <p className="text-zinc-500 text-sm max-w-2xl mx-auto mt-2">
              Substitua planilhas por um ecossistema completo de gestão, projetado para otimizar seus custos e alavancar o faturamento.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Lembretes via WhatsApp", desc: "Reduza faltas e esquecimentos em até 80% enviando confirmações e lembretes automáticos diretamente ao celular do cliente." },
              { icon: Shield, title: "Gestão Financeira & Comissões", desc: "Controle de fluxo de caixa, relatórios de faturamento e cálculo automatizado de comissão dos barbeiros em tempo real." },
              { icon: Smartphone, title: "Página de Agendamento B2B", desc: "Forneça aos seus clientes um link de reservas rápido e premium, com layout integrado à agenda da sua equipe." }
            ].map((feature, i) => (
              <Card key={i} className="p-6 bg-[#09090b] hover:bg-zinc-900/20 transition-all border border-zinc-800/60 rounded-xl flex flex-col gap-4">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-zinc-300" />
                </div>
                <h3 className="text-base font-semibold font-heading text-white mt-1">{feature.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Seção 3: Como Funciona (ÂNCORA #como-funciona) */}
      <section id="como-funciona" className="w-full py-20 relative z-10 scroll-mt-24 bg-[#08080a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-10">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-white leading-tight">
                A experiência perfeita <br />
                para sua operação.
              </h2>
              <div className="space-y-6">
                {[
                  { step: 1, title: "Seus clientes acessam", desc: "Eles visualizam os serviços, barbeiros e horários em uma interface de carregamento instantâneo." },
                  { step: 2, title: "O agendamento cai no painel", desc: "A agenda de sua equipe é atualizada em tempo real no seu painel, sem conflitos ou duplicidade de horários." },
                  { step: 3, title: "WhatsApp é disparado", desc: "O sistema confirma o horário com o cliente e programa lembretes periódicos para maximizar a retenção." }
                ].map((s, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border border-zinc-850 bg-zinc-900 flex items-center justify-center font-heading font-bold text-xs text-zinc-300">
                      {s.step}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold font-heading text-white mb-1">{s.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/barbearias" className="inline-block">
                <Button variant="outline" className="border-zinc-850 hover:bg-zinc-900 text-zinc-300 hover:text-white flex items-center gap-2 transition-colors text-xs h-10 px-4">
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

      {/* Seção 4: Pricing / Planos B2B (Clean e Sem Glows Exagerados) */}
      <section className="w-full py-20 relative z-10 bg-[#050507] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white">Licenças de Uso</h2>
            <p className="text-zinc-500 text-sm mt-2">Escolha o plano ideal para gerenciar sua equipe e automatizar seu estabelecimento.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            
            {/* Starter B2B */}
            <Card className="p-6 bg-[#09090b] border border-zinc-850 flex flex-col hover:border-zinc-800 transition-all rounded-xl">
              <h3 className="text-lg font-bold font-heading text-white mb-0.5">Starter</h3>
              <p className="text-[11px] text-zinc-500 mb-5">Para profissionais autônomos ou novos negócios.</p>
              <div className="text-3xl font-bold mb-5 text-white">R$ 49<span className="text-xs text-zinc-500 font-normal">/mês</span></div>
              
              <ul className="space-y-3 mb-6 flex-1 text-[11px] text-zinc-400 border-t border-zinc-850 pt-5">
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> 1 Licença de Estabelecimento</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> Até 2 Barbeiros na equipe</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> Agendamentos online ilimitados</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> Link exclusivo de agendamento</li>
              </ul>
              
              <Link href="/register" className="w-full">
                <Button variant="outline" className="w-full border-zinc-850 hover:bg-zinc-900 transition-colors text-xs h-10">Começar Teste Grátis</Button>
              </Link>
            </Card>

            {/* Pro - Destaque B2B */}
            <Card className="p-6 bg-[#09090b] border-2 border-zinc-750 relative flex flex-col rounded-xl shadow-xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-800 text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">
                Recomendado
              </div>
              <h3 className="text-lg font-bold font-heading text-white mb-0.5">Pro</h3>
              <p className="text-[11px] text-zinc-500 mb-5">Para barbearias consolidadas que buscam automação.</p>
              <div className="text-3xl font-bold mb-5 text-white">R$ 99<span className="text-xs text-zinc-500 font-normal">/mês</span></div>
              
              <ul className="space-y-3 mb-6 flex-1 text-[11px] text-zinc-300 border-t border-zinc-850 pt-5">
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-primary" /> 1 Licença de Estabelecimento</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-primary" /> Até 5 Barbeiros na equipe</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-primary" /> Lembretes via WhatsApp</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-primary" /> Painel Financeiro Completo</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-primary" /> Cálculo de comissões automático</li>
              </ul>
              
              <Link href="/register" className="w-full">
                <Button className="w-full bg-white text-black hover:bg-zinc-200 transition-colors text-xs font-bold h-10 rounded-lg">Ativar Licença Pro</Button>
              </Link>
            </Card>

            {/* Elite B2B */}
            <Card className="p-6 bg-[#09090b] border border-zinc-850 flex flex-col hover:border-zinc-800 transition-all rounded-xl">
              <h3 className="text-lg font-bold font-heading text-white mb-0.5">Elite</h3>
              <p className="text-[11px] text-zinc-500 mb-5">Para redes de franquia ou grandes operações.</p>
              <div className="text-3xl font-bold mb-5 text-white">R$ 199<span className="text-xs text-zinc-500 font-normal">/mês</span></div>
              
              <ul className="space-y-3 mb-6 flex-1 text-[11px] text-zinc-400 border-t border-zinc-850 pt-5">
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> Múltiplas Unidades</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> Barbeiros ilimitados</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> API & Webhooks para integrações</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-zinc-500" /> Suporte prioritário 24/7</li>
              </ul>
              
              <Link href="/register" className="w-full">
                <Button variant="outline" className="w-full border-zinc-850 hover:bg-zinc-900 transition-colors text-xs h-10">Contatar Vendas</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="w-full border-t border-zinc-900 bg-[#08080a] py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="font-heading font-semibold text-base text-white flex items-center gap-1.5">
            <Scissors className="w-3.5 h-3.5 text-primary rotate-90" />
            <span>BarberSaaS</span>
          </Link>
          <div className="flex items-center gap-6 text-xs">
            <Link href="/barbearias" className="text-zinc-500 hover:text-zinc-300 transition-colors">Agendar</Link>
            <Link href="/login" className="text-zinc-500 hover:text-zinc-300 transition-colors">Entrar</Link>
            <Link href="/register" className="text-zinc-500 hover:text-zinc-300 transition-colors">Cadastrar Barbearia</Link>
          </div>
          <div className="text-zinc-600 text-[10px] flex flex-col md:items-end gap-0.5 text-center md:text-right">
            <span>© {new Date().getFullYear()} BarberSaaS. Todos os direitos reservados.</span>
            <span>Desenvolvido pela <span className="text-zinc-400 font-medium">Agência Dump</span></span>
          </div>
        </div>
      </footer>
    </main>
  );
}
