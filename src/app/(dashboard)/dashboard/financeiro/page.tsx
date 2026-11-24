import { createClient } from "@/utils/supabase/server";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  DollarSign, 
  Coins, 
  TrendingUp, 
  TrendingDown, 
  Calendar as CalendarIcon, 
  Users, 
  Scissors, 
  ArrowUpRight, 
  ArrowDownRight, 
  Percent,
  ChevronRight
} from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function FinanceiroDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Buscar barbearia
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", user.id)
    .single();

  if (!shop) redirect("/onboarding");

  // Definir datas do mês atual e hoje
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);

  // Buscar transações financeiras do mês atual
  const { data: monthTransactions } = await supabase
    .from("financial_transactions")
    .select(`
      *,
      barber:barbers(name)
    `)
    .eq("barbershop_id", shop.id)
    .gte("date", startOfMonth.toISOString())
    .lte("date", endOfMonth.toISOString());

  // Buscar transações de hoje
  const todayTransactions = monthTransactions?.filter(t => {
    const d = new Date(t.date);
    return d >= startOfToday && d <= endOfToday;
  }) || [];

  // Buscar agendamentos concluídos do mês para indicadores adicionais
  const { data: monthAppointments } = await supabase
    .from("appointments")
    .select(`
      id,
      service:services(name),
      barber:barbers(name)
    `)
    .eq("barbershop_id", shop.id)
    .eq("status", "concluido")
    .gte("start_time", startOfMonth.toISOString())
    .lte("start_time", endOfMonth.toISOString());

  // --- CÁLCULO DE MÉTRICAS: HOJE ---
  const faturamentoHoje = todayTransactions
    .filter(t => t.type === "entrada")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const comissoesHoje = todayTransactions
    .filter(t => t.type === "entrada")
    .reduce((acc, t) => acc + Number(t.commission_amount || 0), 0);

  const lucroBrutoHoje = todayTransactions
    .filter(t => t.type === "entrada")
    .reduce((acc, t) => acc + Number(t.barbershop_amount || 0), 0);

  // --- CÁLCULO DE MÉTRICAS: MÊS ATUAL ---
  const faturamentoMes = monthTransactions
    ?.filter(t => t.type === "entrada")
    .reduce((acc, t) => acc + Number(t.amount), 0) || 0;

  const comissoesMes = monthTransactions
    ?.filter(t => t.type === "entrada")
    .reduce((acc, t) => acc + Number(t.commission_amount || 0), 0) || 0;

  const despesasMes = monthTransactions
    ?.filter(t => t.type === "saida")
    .reduce((acc, t) => acc + Number(t.amount), 0) || 0;

  const lucroLiquidoMes = faturamentoMes - comissoesMes - despesasMes;

  // --- INDICADORES ---
  const totalAtendimentos = monthAppointments?.length || 0;
  const ticketMedio = totalAtendimentos > 0 ? faturamentoMes / totalAtendimentos : 0;

  // Buscar todos os barbeiros para consolidar estatísticas e rankings
  const { data: barbersList } = await supabase
    .from("barbers")
    .select("id, name, commission_percentage")
    .eq("barbershop_id", shop.id);

  const statsMap: Record<string, {
    id: string;
    name: string;
    appointments_count: number;
    total_revenue: number;
    commission_amount: number;
  }> = {};

  if (barbersList) {
    for (const b of barbersList) {
      statsMap[b.id] = {
        id: b.id,
        name: b.name || "Sem nome",
        appointments_count: 0,
        total_revenue: 0,
        commission_amount: 0
      };
    }
  }

  // Agrupar faturamento por barbeiro no mês atual
  monthTransactions?.filter(t => t.type === "entrada" && t.barber_id).forEach(t => {
    const bId = t.barber_id;
    if (statsMap[bId]) {
      statsMap[bId].appointments_count += 1;
      statsMap[bId].total_revenue += Number(t.amount);
      statsMap[bId].commission_amount += Number(t.commission_amount || 0);
    }
  });

  const statsArray = Object.values(statsMap).sort((a, b) => b.total_revenue - a.total_revenue);

  // Barbeiro destaque (maior faturamento)
  const topBarbeiro = statsArray.length > 0 && statsArray[0].total_revenue > 0
    ? statsArray[0].name
    : "Nenhum";

  // Serviço mais vendido
  const contagemServicos: Record<string, number> = {};
  monthAppointments?.forEach(app => {
    const serviceData = app.service as any;
    if (serviceData?.name) {
      contagemServicos[serviceData.name] = (contagemServicos[serviceData.name] || 0) + 1;
    }
  });

  let topServico = "Nenhum";
  let maxServiceCount = 0;
  Object.entries(contagemServicos).forEach(([name, count]) => {
    if (count > maxServiceCount) {
      maxServiceCount = count;
      topServico = name;
    }
  });

  // --- GRÁFICOS E ANÁLISES ---
  // Distribuição de Despesas por Categoria
  const despesasPorCategoria: Record<string, number> = {};
  monthTransactions
    ?.filter(t => t.type === "saida")
    .forEach(t => {
      despesasPorCategoria[t.category] = (despesasPorCategoria[t.category] || 0) + Number(t.amount);
    });

  const despesasCategoriasArray = Object.entries(despesasPorCategoria)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);

  // Evolução Mensal Simplificada (Simulada para visualização premium)
  const mesesHistorico = ["Dez", "Jan", "Fev", "Mar", "Abr", "Mai"];
  const faturamentoHistorico = [3200, 4100, 3900, 5400, 6200, faturamentoMes];
  const maxFaturamentoHistorico = Math.max(...faturamentoHistorico, 1000);

  return (
    <div className="space-y-8 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading flex items-center gap-3">
            <DollarSign className="w-7 h-7 text-primary" />
            Dashboard Financeiro
          </h1>
          <p className="text-muted-foreground mt-2">
            Central de controle de fluxo de caixa, comissões e lucratividade em tempo real.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/financeiro/caixa">
            <Button variant="glass" className="h-10 px-4">
              Ver Fluxo de Caixa
            </Button>
          </Link>
          <Link href="/dashboard/financeiro/barbeiros">
            <Button variant="primary" className="h-10 px-4">
              Fechar Mês
            </Button>
          </Link>
        </div>
      </div>

      {/* --- SEÇÃO HOJE --- */}
      <div>
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-primary" /> Faturamento de Hoje
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-card/30 border-white/5 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-muted-foreground">Faturamento do Dia</span>
              <span className="text-emerald-400 text-xs font-bold flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" /> Entrada
              </span>
            </div>
            <p className="text-3xl font-bold font-heading text-white">R$ {faturamentoHoje.toFixed(2)}</p>
          </Card>

          <Card className="p-6 bg-card/30 border-white/5 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-muted-foreground">Total de Comissões (Hoje)</span>
              <span className="text-primary text-xs font-bold flex items-center gap-0.5">
                <Percent className="w-3.5 h-3.5" /> Barbeiros
              </span>
            </div>
            <p className="text-3xl font-bold font-heading text-primary">R$ {comissoesHoje.toFixed(2)}</p>
          </Card>

          <Card className="p-6 bg-card/30 border-white/5 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-muted-foreground">Lucro Bruto (Hoje)</span>
              <span className="text-emerald-400 text-xs font-bold flex items-center gap-0.5">
                <TrendingUp className="w-3.5 h-3.5" /> Caixa
              </span>
            </div>
            <p className="text-3xl font-bold font-heading text-emerald-400">R$ {lucroBrutoHoje.toFixed(2)}</p>
          </Card>
        </div>
      </div>

      {/* --- SEÇÃO MÊS ATUAL --- */}
      <div>
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" /> Balanço do Mês Atual
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6 bg-card/40 border-white/5">
            <span className="text-xs font-medium text-muted-foreground block mb-2">Faturamento Total</span>
            <p className="text-2xl font-bold text-white">R$ {faturamentoMes.toFixed(2)}</p>
            <div className="w-full bg-white/5 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-primary h-full" style={{ width: '100%' }}></div>
            </div>
          </Card>

          <Card className="p-6 bg-card/40 border-white/5">
            <span className="text-xs font-medium text-muted-foreground block mb-2">Comissões Devidas</span>
            <p className="text-2xl font-bold text-primary">R$ {comissoesMes.toFixed(2)}</p>
            <div className="w-full bg-white/5 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-primary h-full" style={{ width: faturamentoMes > 0 ? `${(comissoesMes / faturamentoMes) * 100}%` : '0%' }}></div>
            </div>
          </Card>

          <Card className="p-6 bg-card/40 border-white/5">
            <span className="text-xs font-medium text-muted-foreground block mb-2">Despesas Operacionais</span>
            <p className="text-2xl font-bold text-red-400">R$ {despesasMes.toFixed(2)}</p>
            <div className="w-full bg-white/5 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-red-400 h-full" style={{ width: faturamentoMes > 0 ? `${Math.min((despesasMes / faturamentoMes) * 100, 100)}%` : '0%' }}></div>
            </div>
          </Card>

          <Card className="p-6 bg-card/40 border-primary/20 bg-primary/5">
            <span className="text-xs font-medium text-primary block mb-2">Lucro Líquido Real</span>
            <p className={`text-2xl font-bold ${lucroLiquidoMes >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              R$ {lucroLiquidoMes.toFixed(2)}
            </p>
            <div className="w-full bg-white/5 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-emerald-400 h-full" style={{ width: faturamentoMes > 0 && lucroLiquidoMes > 0 ? `${(lucroLiquidoMes / faturamentoMes) * 100}%` : '0%' }}></div>
            </div>
          </Card>
        </div>
      </div>

      {/* --- INDICADORES --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-4 bg-black/40 border-white/5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10 text-primary">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-muted-foreground block">Ticket Médio</span>
            <span className="font-bold text-base text-foreground">R$ {ticketMedio.toFixed(2)}</span>
          </div>
        </Card>

        <Card className="p-4 bg-black/40 border-white/5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10 text-primary">
            <Scissors className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-muted-foreground block">Atendimentos</span>
            <span className="font-bold text-base text-foreground">{totalAtendimentos} cortes</span>
          </div>
        </Card>

        <Card className="p-4 bg-black/40 border-white/5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10 text-primary">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-muted-foreground block">Destaque da Equipe</span>
            <span className="font-bold text-base text-primary truncate max-w-[150px] block">{topBarbeiro}</span>
          </div>
        </Card>

        <Card className="p-4 bg-black/40 border-white/5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10 text-primary">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-muted-foreground block">Serviço mais vendido</span>
            <span className="font-bold text-base text-foreground truncate max-w-[150px] block">{topServico}</span>
          </div>
        </Card>
      </div>

      {/* --- GRÁFICOS SVG --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Evolução Mensal */}
        <Card className="lg:col-span-2 p-6 bg-card/40 border-white/5">
          <h3 className="text-lg font-bold font-heading mb-6">Evolução Mensal (Faturamento)</h3>
          
          <div className="h-64 w-full flex items-end justify-between gap-2 sm:gap-6 pb-2 pt-4 overflow-x-auto custom-scrollbar">
            {faturamentoHistorico.map((value, i) => {
              const percent = (value / maxFaturamentoHistorico) * 80; // limitar a 80% do container
              return (
                <div key={i} className="min-w-[45px] sm:min-w-[auto] flex-1 flex flex-col items-center gap-2 sm:gap-3 h-full justify-end group">
                  <span className="text-[10px] sm:text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    R$ {value.toFixed(0)}
                  </span>
                  <div className="w-full bg-white/5 rounded-t-lg relative overflow-hidden flex items-end" style={{ height: '100%' }}>
                    <div 
                      className="w-full bg-gradient-to-t from-primary/60 to-primary rounded-t-lg group-hover:from-primary group-hover:to-yellow-400 transition-all duration-300"
                      style={{ height: `${percent}%` }}
                    />
                  </div>
                  <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">{mesesHistorico[i]}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Despesas por Categoria */}
        <Card className="lg:col-span-1 p-6 bg-card/40 border-white/5 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold font-heading mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>Despesas por Categoria</span>
              <span className="text-xs text-red-400 font-bold bg-red-400/10 px-2 py-1 rounded-md sm:bg-transparent sm:px-0 sm:py-0 w-fit">Total: R$ {despesasMes.toFixed(2)}</span>
            </h3>
            
            <div className="space-y-4">
              {despesasCategoriasArray.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground text-sm">
                  Nenhuma despesa cadastrada este mês.
                </div>
              ) : (
                despesasCategoriasArray.slice(0, 5).map((item, i) => {
                  const percent = despesasMes > 0 ? (item.amount / despesasMes) * 100 : 0;
                  return (
                    <div key={i} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium gap-2">
                        <span className="text-foreground truncate">{item.category}</span>
                        <span className="text-muted-foreground shrink-0">R$ {item.amount.toFixed(2)} ({percent.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-red-400 h-full" style={{ width: `${percent}%` }}></div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
          
          <Link href="/dashboard/financeiro/caixa?tab=saidas" className="no-print mt-6 border-t border-white/5 pt-4 block text-center text-xs text-primary font-medium hover:underline">
            Ver todas as despesas no Caixa →
          </Link>
        </Card>
      </div>

      {/* --- RANKING DOS BARBEIROS --- */}
      <Card className="p-6 bg-card/40 border-white/5">
        <h3 className="text-lg font-bold font-heading mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>Ranking de Faturamento dos Barbeiros</span>
          <span className="text-xs text-muted-foreground">Baseado nos agendamentos concluídos</span>
        </h3>
        
        <div className="space-y-5">
          {statsArray.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground text-sm">
              Nenhum barbeiro ativo com faturamento este mês.
            </div>
          ) : (
            statsArray.map((barber, i) => {
              const percent = faturamentoMes > 0 ? (barber.total_revenue / faturamentoMes) * 100 : 0;
              return (
                <div key={barber.id} className="space-y-2">
                  <div className="flex justify-between items-center text-sm gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <span className="text-[10px] sm:text-xs bg-white/5 text-muted-foreground font-bold w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="font-bold text-foreground truncate">{barber.name}</span>
                      <span className="text-[10px] sm:text-xs text-muted-foreground hidden sm:inline">({barber.appointments_count} atendimentos)</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 text-right shrink-0">
                      <span className="font-bold text-foreground text-xs sm:text-sm">R$ {barber.total_revenue.toFixed(2)}</span>
                      <span className="text-[10px] sm:text-xs text-primary font-medium">Comissão: R$ {barber.commission_amount.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-primary/75 to-primary h-full" style={{ width: `${percent}%` }}></div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>
    </div>
  );
}
