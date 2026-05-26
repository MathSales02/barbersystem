import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calendar, CheckCircle, Clock, LayoutDashboard, LogIn, Scissors, Star, Zap, Shield, Smartphone } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Verificar a role do usuário logado para direcionar ao painel correto
  let dashboardLink = "/dashboard";
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    
    if (profile?.role !== "admin") {
      dashboardLink = "/meus-agendamentos";
    }
  }

  // Buscar barbearias reais para a demonstração interativa
  const { data: realBarbershops } = await supabase
    .from("barbershops")
    .select("name, slug")
    .order("created_at", { ascending: false })
    .limit(3);

  const displayBarbershops = realBarbershops && realBarbershops.length > 0
    ? realBarbershops
    : [
        { name: "Donna Mafia", slug: "donna-mafia" },
        { name: "Barber King", slug: "barber-king" },
        { name: "The Fade", slug: "the-fade" }
      ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-start relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-50 absolute top-0 left-0 right-0">
        <Link href="/" className="font-heading font-bold text-2xl tracking-tighter text-gradient">
          BarberSaaS
        </Link>
        <div className="flex gap-3">
          {user ? (
            <Link href={dashboardLink}>
              <Button variant="primary" className="flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4" />
                Acessar Painel
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="hidden md:flex items-center gap-2">
                  <LogIn className="w-4 h-4" />
                  Entrar
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary">Começar Agora</Button>
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-6 pt-32 pb-24 flex flex-col lg:flex-row items-center gap-12 z-10">
        <div className="flex-1 flex flex-col items-start gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-primary/30 text-primary text-sm font-medium">
            <Star className="w-4 h-4" />
            O padrão ouro em gestão de barbearias
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-heading leading-[1.1] tracking-tight">
            Agendamentos <br />
            <span className="text-gradient">Premium</span> <br />
            para sua barbearia.
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-xl">
            Eleve a experiência dos seus clientes com um sistema de agendamento sofisticado, rápido e exclusivo. Diga adeus aos apps genéricos.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
            {user ? (
              <Link href={dashboardLink}>
                <Button size="lg" variant="primary" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]">
                  Acessar meu painel
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            ) : (
              <Link href="/register">
                <Button size="lg" variant="primary" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]">
                  Criar minha conta agora
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            )}
            <Link href="#como-funciona">
              <Button size="lg" variant="glass" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full">
                Ver demonstração
              </Button>
            </Link>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground mt-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" /> Setup em 5 min
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" /> Cancele quando quiser
            </div>
          </div>
        </div>

        {/* Hero Mockup */}
        <div className="flex-1 w-full relative mt-12 lg:mt-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-2xl blur-3xl" />
          <Card className="relative w-full aspect-[4/3] p-0 overflow-hidden border-white/10 shadow-2xl bg-black/40 backdrop-blur-2xl">
            <div className="w-full h-12 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-muted-foreground">barbersaas.com/donna-mafia</span>
            </div>
            <div className="p-8 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <h3 className="font-heading text-2xl font-bold">Agenda do Dia</h3>
                  <p className="text-muted-foreground">3 agendamentos confirmados</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Scissors className="w-6 h-6 text-primary" />
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                {[
                  { nome: "João Silva", servico: "Corte Degradê", hora: "10:00" },
                  { nome: "Pedro Costa", servico: "Barba Completa", hora: "11:30" },
                  { nome: "Carlos Lima", servico: "Corte + Barba", hora: "13:00" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-bold text-primary">
                        {item.nome.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm">{item.nome}</span>
                        <span className="text-xs text-muted-foreground">{item.servico}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-primary font-medium text-sm">
                      <Clock className="w-4 h-4" /> {item.hora}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Features / Benefícios */}
      <section className="w-full py-24 relative z-10 bg-secondary/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">
              Tudo que sua barbearia precisa
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Substitua dezenas de ferramentas genéricas por um ecossistema desenvolvido especificamente para o mercado da beleza.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Agendamento Turbo", desc: "Reduza faltas com lembretes automáticos via WhatsApp e e-mail." },
              { icon: Shield, title: "Controle Total", desc: "Painel financeiro integrado com visão de caixa e relatórios precisos." },
              { icon: Smartphone, title: "App Exclusivo", desc: "Seu cliente agenda em 3 clicks através de uma interface pensada para conversão." }
            ].map((feature, i) => (
              <Card key={i} className="p-8 bg-black/20 hover:bg-white/5 transition-colors border-white/5">
                <feature.icon className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-xl font-bold font-heading mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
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
              <h2 className="text-3xl md:text-5xl font-bold font-heading">
                A experiência perfeita, <br/>
                <span className="text-gradient">do início ao fim.</span>
              </h2>
              <div className="space-y-8">
                {[
                  { step: 1, title: "Escolha a Barbearia", desc: "O cliente acessa a plataforma, navega entre as barbearias parceiras e seleciona a de sua preferência." },
                  { step: 2, title: "Serviço, Barbeiro e Horário", desc: "Acesso em tempo real à agenda do profissional, sem conflitos ou duplos agendamentos. Em 3 cliques." },
                  { step: 3, title: "Confirmação Instantânea", desc: "Agendamento concluído e garantido com confirmação enviada direto para o celular do cliente." }
                ].map((s, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center font-heading font-bold text-xl text-primary">
                      {s.step}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold font-heading mb-2">{s.title}</h4>
                      <p className="text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/barbearias">
                <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Ver Barbearias Disponíveis
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="flex-1 w-full flex justify-center">
               <div className="relative w-full max-w-[320px] aspect-[1/2] flex items-center justify-center">
                 {/* Decorative Smartphone */}
                 <div className="relative w-full h-full border-[6px] md:border-[10px] border-secondary rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-background shadow-2xl">
                    <div className="absolute top-0 w-full h-6 bg-secondary flex justify-center rounded-b-2xl z-20">
                      <div className="w-16 h-3 bg-black rounded-b-xl" />
                    </div>
                    <div className="p-4 pt-10 space-y-3">
                      <div className="w-full h-8 bg-primary/20 rounded-lg border border-primary/20 flex items-center px-3">
                        <span className="text-[9px] text-primary font-bold truncate">Escolha uma Barbearia 💈</span>
                      </div>
                      <div className="space-y-2">
                        {displayBarbershops.map((shop, i) => (
                          <Link href={`/${shop.slug}`} key={shop.slug || i} className="block w-full">
                            <div className="w-full h-14 bg-white/5 rounded-xl border border-white/10 flex items-center gap-2 px-3 hover:bg-white/10 transition-colors cursor-pointer">
                              <div className="w-7 h-7 rounded-lg bg-primary/20 flex-shrink-0 flex items-center justify-center">
                                <Scissors className="w-3 h-3 text-primary" />
                              </div>
                              <span className="text-[9px] font-bold text-foreground truncate">{shop.name}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <Link href="/barbearias" className="block w-full">
                        <div className="w-full h-10 bg-primary/80 hover:bg-primary rounded-lg mt-2 shadow-[0_0_15px_rgba(212,175,55,0.3)] flex items-center justify-center transition-colors cursor-pointer">
                          <span className="text-[9px] font-bold text-black">Agendar Horário →</span>
                        </div>
                      </Link>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Planos */}
      <section className="w-full py-24 relative z-10 bg-secondary/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Planos que crescem com você</h2>
            <p className="text-muted-foreground text-lg">Sem taxas escondidas. Cancele a qualquer momento.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter */}
            <Card className="p-8 bg-black/40 border-white/5 flex flex-col">
              <h3 className="text-2xl font-bold font-heading mb-2">Starter</h3>
              <div className="text-4xl font-bold mb-6">R$ 49<span className="text-lg text-muted-foreground font-normal">/mês</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-muted-foreground">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Até 2 barbeiros</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Agendamentos ilimitados</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Lembretes básicos</li>
              </ul>
              <Link href="/register" className="w-full">
                <Button variant="outline" className="w-full">Começar Trial</Button>
              </Link>
            </Card>

            {/* Pro - Destaque */}
            <Card className="p-8 bg-black/60 border-primary/50 relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(212,175,55,0.15)] flex flex-col z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                MAIS VENDIDO
              </div>
              <h3 className="text-2xl font-bold font-heading mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-6 text-primary">R$ 99<span className="text-lg text-muted-foreground font-normal">/mês</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-foreground">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Até 5 barbeiros</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Gestão financeira avançada</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Lembretes WhatsApp</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Página personalizada</li>
              </ul>
              <Link href="/register" className="w-full">
                <Button variant="primary" className="w-full">Assinar Pro</Button>
              </Link>
            </Card>

            {/* Elite */}
            <Card className="p-8 bg-black/40 border-white/5 flex flex-col">
              <h3 className="text-2xl font-bold font-heading mb-2">Elite</h3>
              <div className="text-4xl font-bold mb-6">R$ 199<span className="text-lg text-muted-foreground font-normal">/mês</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-muted-foreground">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Barbeiros ilimitados</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> API e Integrações</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Multi-unidades</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Suporte prioritário 24/7</li>
              </ul>
              <Link href="/register" className="w-full">
                <Button variant="outline" className="w-full">Falar com Consultor</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-background py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="font-heading font-bold text-xl text-gradient">BarberSaaS</Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/barbearias" className="text-muted-foreground hover:text-foreground transition-colors">Agendar</Link>
            <Link href="/login" className="text-muted-foreground hover:text-foreground transition-colors">Entrar</Link>
            <Link href="/register" className="text-muted-foreground hover:text-foreground transition-colors">Cadastrar</Link>
          </div>
          <div className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} BarberSaaS. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </main>
  );
}
