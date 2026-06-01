import { Calendar, LayoutDashboard, LogOut, Scissors, Settings, User, Users, Coins, DollarSign, BarChart3 } from "lucide-react";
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

  if (!profile || profile.role !== "admin") {
    redirect("/meus-agendamentos");
  }

  // Verifica se o usuário tem uma barbearia cadastrada
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", user.id)
    .single();

  if (!shop) {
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
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-card/30 flex flex-col backdrop-blur-xl">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2 text-primary">
            <Scissors className="w-5 h-5" />
            <span className="font-heading font-bold text-lg text-foreground">BarberSaaS</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium">
              <LayoutDashboard className="w-5 h-5" /> Visão Geral
            </Link>
            <Link href="/dashboard/agenda" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              <Calendar className="w-5 h-5" /> Agenda
            </Link>
            <Link href="/dashboard/servicos" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              <Scissors className="w-5 h-5" /> Serviços
            </Link>
            <Link href="/dashboard/equipe" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              <User className="w-5 h-5" /> Equipe
            </Link>
            <Link href="/dashboard/clientes" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              <Users className="w-5 h-5" /> Clientes
            </Link>
            
            <div className="pt-4 mt-4 border-t border-white/5">
              <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Financeiro</p>
              <Link href="/dashboard/financeiro" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                <BarChart3 className="w-5 h-5" /> Dashboard
              </Link>
              <Link href="/dashboard/financeiro/comissoes" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                <Coins className="w-5 h-5" /> Comissões
              </Link>
              <Link href="/dashboard/financeiro/caixa" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                <DollarSign className="w-5 h-5" /> Caixa
              </Link>
              <Link href="/dashboard/financeiro/barbeiros" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                <Users className="w-5 h-5" /> Barbeiros
              </Link>
            </div>

            <div className="pt-4 mt-4 border-t border-white/5">
              <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Configurações</p>
              <Link href="/dashboard/settings/integrations" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                <Settings className="w-5 h-5" /> Integrações
              </Link>
              <Link href="/dashboard/settings/billing" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                <Settings className="w-5 h-5" /> Faturamento
              </Link>
            </div>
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
        <header className="h-16 border-b border-white/5 bg-background/50 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <h2 className="font-heading font-bold text-xl">Visão Geral</h2>
          <div className="flex items-center gap-4">
            <div className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              Plano Pro
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8 relative z-0">
          {/* Background Decorativo sutil no conteúdo */}
          <div className="absolute top-[-10%] right-[-5%] w-[30%] h-[30%] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
          {children}
        </div>
      </main>
    </div>
  );
}
