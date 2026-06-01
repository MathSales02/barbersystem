import { Calendar, LayoutDashboard, LogOut, Scissors, Settings, User, Users, Coins, DollarSign, BarChart3, Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { logout } from "@/app/actions/auth";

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

  if (!profile || (profile.role !== "admin" && profile.role !== "barber")) {
    redirect("/meus-agendamentos");
  }

  const isAdmin = profile.role === "admin";
  const isBarber = profile.role === "barber";

  let hasShop = false;

  if (isAdmin) {
    // Verifica se o admin tem uma barbearia cadastrada
    const { data: shop } = await supabase
      .from("barbershops")
      .select("id")
      .eq("owner_id", user.id)
      .single();
    if (shop) hasShop = true;
  } else if (isBarber) {
    // Verifica se o barbeiro está associado a alguma barbearia
    const { data: barber } = await supabase
      .from("barbers")
      .select("barbershop_id")
      .eq("profile_id", user.id)
      .single();
    if (barber?.barbershop_id) hasShop = true;
  }

  if (!hasShop) {
    redirect("/onboarding");
  }

  const navItems = [
    { icon: LayoutDashboard, label: "Visão Geral", href: "/dashboard" },
    { icon: Calendar, label: "Agenda", href: "/dashboard/agenda" },
    { icon: Users, label: "Clientes", href: "/dashboard/clientes" },
    { icon: Settings, label: "Configurações", href: "/dashboard/settings" },
  ];

  // Extrair o primeiro nome ou usar o email se não houver nome
  const userName = user.user_metadata?.full_name?.split(" ")[0] || user.email?.split("@")[0] || "Usuário";
  const userInitials = userName.charAt(0).toUpperCase();

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Checkbox para controlar o estado da sidebar em mobile */}
      <input type="checkbox" id="sidebar-toggle" className="hidden peer" />

      {/* Overlay escuro em mobile ao abrir a sidebar */}
      <label 
        htmlFor="sidebar-toggle" 
        className="fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto lg:hidden"
      />

      {/* Sidebar */}
      <aside className="fixed lg:static inset-y-0 left-0 z-50 w-64 border-r border-white/5 bg-[#0c0c0e]/95 lg:bg-card/30 flex flex-col backdrop-blur-xl transition-transform duration-300 -translate-x-full peer-checked:translate-x-0 lg:translate-x-0">
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_10px_rgba(220,38,38,0.3)]">
              <Scissors className="w-3.5 h-3.5 text-white rotate-90" />
            </div>
            <span className="font-heading font-bold text-base text-foreground">NaRegua</span>
          </Link>
          <label 
            htmlFor="sidebar-toggle" 
            className="lg:hidden p-1.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-foreground cursor-pointer"
          >
            <span className="sr-only">Fechar menu</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </label>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium">
              <LayoutDashboard className="w-5 h-5" /> Visão Geral
            </Link>
            <Link href="/dashboard/agenda" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              <Calendar className="w-5 h-5" /> Agenda
            </Link>
            {isAdmin && (
              <>
                <Link href="/dashboard/servicos" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                  <Scissors className="w-5 h-5" /> Serviços
                </Link>
                <Link href="/dashboard/equipe" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                  <User className="w-5 h-5" /> Equipe
                </Link>
              </>
            )}
            <Link href="/dashboard/clientes" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              <Users className="w-5 h-5" /> Clientes
            </Link>
            
            <div className="pt-4 mt-4 border-t border-white/5">
              <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Financeiro</p>
              {isAdmin && (
                <Link href="/dashboard/financeiro" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                  <BarChart3 className="w-5 h-5" /> Dashboard
                </Link>
              )}
              <Link href="/dashboard/financeiro/comissoes" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                <Coins className="w-5 h-5" /> Comissões
              </Link>
              {isAdmin && (
                <>
                  <Link href="/dashboard/financeiro/caixa" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                    <DollarSign className="w-5 h-5" /> Caixa
                  </Link>
                  <Link href="/dashboard/financeiro/barbeiros" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                    <Users className="w-5 h-5" /> Barbeiros
                  </Link>
                </>
              )}
            </div>

            {isAdmin && (
              <div className="pt-4 mt-4 border-t border-white/5">
                <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Configurações</p>
                <Link href="/dashboard/settings/integrations" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                  <Settings className="w-5 h-5" /> Integrações
                </Link>
                <Link href="/dashboard/settings/billing" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                  <Settings className="w-5 h-5" /> Faturamento
                </Link>
              </div>
            )}
          </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 border border-white/5 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary uppercase">
              {userInitials}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-medium truncate">{userName}</span>
              <span className="text-xs text-muted-foreground truncate">{user.email}</span>
            </div>
          </div>
          <form action={logout}>
            <Button type="submit" variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10">
              <LogOut className="w-5 h-5 mr-3" />
              Sair da conta
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative">
        <header className="h-16 border-b border-white/5 bg-background/50 backdrop-blur-md flex items-center justify-between px-4 md:px-6 lg:px-8 z-10">
          <div className="flex items-center gap-2">
            <label 
              htmlFor="sidebar-toggle" 
              className="lg:hidden p-2 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-foreground cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </label>
            <h2 className="font-heading font-bold text-lg md:text-xl">Painel</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium border border-primary/20">
              Plano Pro
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 relative z-0">
          {/* Background Decorativo sutil no conteúdo */}
          <div className="absolute top-[-10%] right-[-5%] w-[30%] h-[30%] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
          {children}
        </div>
      </main>
    </div>
  );
}
