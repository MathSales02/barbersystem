import { Calendar, LayoutDashboard, LogOut, Scissors, Settings, User, Users, Coins, DollarSign, BarChart3, Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { logout } from "@/app/actions/auth";

const PLAN_LABELS: Record<string, string> = {
  free: "Grátis",
  solo: "Solo",
  equipe: "Equipe",
  pro: "Pro",
  elite: "Elite",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    redirect("/login");
  }

  // Verifica a role do usuário logado
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || (profile.role !== "admin" && profile.role !== "barbeiro")) {
    redirect("/meus-agendamentos");
  }

  const isAdmin = profile.role === "admin";
  const isBarber = profile.role === "barbeiro";

  let hasShop = false;
  let planName = "free";

  if (isAdmin) {
    // Verifica se o admin tem uma barbearia cadastrada
    const { data: shop } = await supabase
      .from("barbershops")
      .select("id, plan")
      .eq("owner_id", user.id)
      .single();
    if (shop) {
      hasShop = true;
      planName = shop.plan || "free";
    }
  } else if (isBarber) {
    // Verifica se o barbeiro está associado a alguma barbearia
    const { data: barber } = await supabase
      .from("barbers")
      .select("barbershop_id")
      .eq("profile_id", user.id)
      .maybeSingle();
    if (barber?.barbershop_id) hasShop = true;
  }

  if (!hasShop) {
    redirect(isAdmin ? "/onboarding" : "/meus-agendamentos");
  }

  const planLabel = PLAN_LABELS[planName] ?? "Grátis";

  // Extrair o primeiro nome ou usar o email se não houver nome
  const userName = user.user_metadata?.full_name?.split(" ")[0] || user.email?.split("@")[0] || "Usuário";
  const userInitials = userName.charAt(0).toUpperCase();

  return (
    <div className="flex h-[100dvh] w-full bg-background overflow-hidden pb-16 lg:pb-0">
      
      {/* 
        ========================================
        DESKTOP SIDEBAR (Oculta no mobile)
        ========================================
      */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-white/5 bg-[#0c0c0e]/95 lg:bg-card/30 backdrop-blur-xl shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-white/5 shrink-0">
          <Link href="/" className="flex items-center gap-2">
            <img src="/bbs.png" alt="BBS Logo" className="h-7 w-auto object-contain" />
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
            <LayoutDashboard className="w-5 h-5" /> Visão Geral
          </Link>
          {isBarber && (
            <Link href="/dashboard/minha-agenda" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
              <Calendar className="w-5 h-5" /> Minha Agenda
            </Link>
          )}

          {isAdmin && (
            <>
              <Link href="/dashboard/agenda" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                <Calendar className="w-5 h-5" /> Agenda
              </Link>
              <Link href="/dashboard/servicos" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                <Scissors className="w-5 h-5" /> Serviços
              </Link>
              <Link href="/dashboard/equipe" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                <User className="w-5 h-5" /> Equipe
              </Link>
              <Link href="/dashboard/clientes" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                <Users className="w-5 h-5" /> Clientes
              </Link>
            </>
          )}

          {isAdmin && (
          <div className="pt-4 mt-4 border-t border-white/5">
            <p className="px-4 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest mb-2">Financeiro</p>
            {isAdmin && (
              <Link href="/dashboard/financeiro" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                <BarChart3 className="w-5 h-5" /> Dashboard
              </Link>
            )}
            <Link href="/dashboard/financeiro/comissoes" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
              <Coins className="w-5 h-5" /> Comissões
            </Link>
            {isAdmin && (
              <>
                <Link href="/dashboard/financeiro/caixa" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                  <DollarSign className="w-5 h-5" /> Caixa
                </Link>
                <Link href="/dashboard/financeiro/barbeiros" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                  <Users className="w-5 h-5" /> Barbeiros
                </Link>
              </>
            )}
          </div>
          )}

          {isAdmin && (
            <div className="pt-4 mt-4 border-t border-white/5">
              <p className="px-4 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest mb-2">Configurações</p>
              <Link href="/dashboard/settings/integrations" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                <Settings className="w-5 h-5" /> Integrações
              </Link>
              <Link href="/dashboard/settings/billing" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                <Settings className="w-5 h-5" /> Faturamento
              </Link>
            </div>
          )}
        </nav>

        <div className="p-4 border-t border-white/5 shrink-0">
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 border border-white/5 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary uppercase shrink-0">
              {userInitials}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-medium truncate">{userName}</span>
              <span className="text-xs text-muted-foreground truncate">{user.email}</span>
            </div>
          </div>
          <form action={logout}>
            <Button type="submit" variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10">
              <LogOut className="w-5 h-5 mr-3" />
              Sair
            </Button>
          </form>
        </div>
      </aside>

      {/* 
        ========================================
        MAIN CONTENT AREA
        ========================================
      */}
      <main className="flex-1 flex flex-col h-full relative min-w-0 overflow-hidden">
        {/* Desktop Header (Hidden on Mobile as Bottom Nav replaces it) */}
        <header className="hidden lg:flex h-16 border-b border-white/5 bg-background/50 backdrop-blur-md items-center justify-between px-6 lg:px-8 z-10 shrink-0">
          <h2 className="font-heading font-bold text-xl">Painel</h2>
          <div className="flex items-center gap-4">
            <div className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              Plano {planLabel}
            </div>
          </div>
        </header>
        
        {/* Mobile Header (Only visible on small screens) */}
        <header className="flex lg:hidden h-14 border-b border-white/5 bg-background/80 backdrop-blur-xl items-center justify-between px-4 shrink-0 z-10 safe-top">
          <Link href="/" className="flex items-center gap-2">
             <img src="/bbs.png" alt="BBS Logo" className="h-6 w-auto object-contain" />
          </Link>
          <div className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/20">
            {planLabel}
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 relative z-0 custom-scrollbar">
          {/* Background Decorativo sutil */}
          <div className="fixed top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-[-1]" />
          {children}
        </div>
      </main>

      {/* 
        ========================================
        MOBILE BOTTOM NAVIGATION
        ========================================
      */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-background/80 backdrop-blur-xl border-t border-white/5 flex items-center justify-around z-50 safe-bottom">
        <Link href="/dashboard" className="flex flex-col items-center justify-center w-full py-2.5 text-muted-foreground hover:text-primary active:scale-95 transition-all">
          <LayoutDashboard className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium">Início</span>
        </Link>
        <Link href={isAdmin ? "/dashboard/agenda" : "/dashboard/minha-agenda"} className="flex flex-col items-center justify-center w-full py-2.5 text-muted-foreground hover:text-primary active:scale-95 transition-all">
          <Calendar className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium">Agenda</span>
        </Link>
        {isAdmin && (
          <Link href="/dashboard/financeiro" className="flex flex-col items-center justify-center w-full py-2.5 text-muted-foreground hover:text-primary active:scale-95 transition-all">
            <DollarSign className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-medium">Caixa</span>
          </Link>
        )}
        {isAdmin && (
          <Link href="/dashboard/clientes" className="flex flex-col items-center justify-center w-full py-2.5 text-muted-foreground hover:text-primary active:scale-95 transition-all">
            <Users className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-medium">Clientes</span>
          </Link>
        )}
        
        {/* Usando label+checkbox pro menu "Mais" nativo via CSS puro sem JS */}
        <label htmlFor="mobile-more-toggle" className="flex flex-col items-center justify-center w-full py-2.5 text-muted-foreground hover:text-primary active:scale-95 transition-all cursor-pointer">
          <Menu className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium">Mais</span>
        </label>
      </nav>

      {/* Mobile "More" Fullscreen Overlay */}
      <input type="checkbox" id="mobile-more-toggle" className="hidden peer" />
      <div className="fixed inset-0 bg-background/95 backdrop-blur-2xl z-[60] flex flex-col transition-all duration-300 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto lg:hidden">
        <div className="flex items-center justify-between p-4 border-b border-white/5 safe-top">
          <h2 className="font-heading font-bold text-lg">Menu</h2>
          <label htmlFor="mobile-more-toggle" className="p-2 rounded-full bg-white/5 cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </label>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-20">
          {/* User Info */}
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
             <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-xl uppercase shrink-0">
              {userInitials}
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-bold text-lg truncate">{userName}</span>
              <span className="text-xs text-muted-foreground truncate">{user.email}</span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-widest px-2 mb-3">Gerenciamento</p>
            {isAdmin && (
              <Link href="/dashboard/servicos" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <Scissors className="w-5 h-5 text-primary" /> 
                <span className="font-medium">Serviços</span>
              </Link>
            )}
            {isAdmin && (
              <Link href="/dashboard/equipe" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors mt-2">
                <User className="w-5 h-5 text-primary" /> 
                <span className="font-medium">Equipe</span>
              </Link>
            )}
            {isAdmin && (
              <Link href="/dashboard/financeiro/comissoes" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors mt-2">
                <Coins className="w-5 h-5 text-primary" /> 
                <span className="font-medium">Comissões</span>
              </Link>
            )}
          </div>

          {isAdmin && (
             <div className="space-y-1 pt-2">
               <p className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-widest px-2 mb-3">Configurações</p>
               <Link href="/dashboard/settings/integrations" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                 <Settings className="w-5 h-5 text-muted-foreground" /> 
                 <span className="font-medium">Integrações</span>
               </Link>
               <Link href="/dashboard/settings/billing" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors mt-2">
                 <Settings className="w-5 h-5 text-muted-foreground" /> 
                 <span className="font-medium">Faturamento</span>
               </Link>
             </div>
          )}

          <div className="pt-6">
            <form action={logout}>
              <Button type="submit" variant="ghost" className="w-full h-12 rounded-xl text-base font-bold bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20">
                Sair da conta
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
