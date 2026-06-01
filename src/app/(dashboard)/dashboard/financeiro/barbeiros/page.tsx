import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Calendar as CalendarIcon, Trophy, Award, Printer, DollarSign, CheckSquare, ChevronRight } from "lucide-react";
import { closeMonth } from "@/app/actions/admin";
import { redirect } from "next/navigation";
import Link from "next/link";

interface PageProps {
  searchParams: Promise<{
    periodo?: string;
    de?: string;
    ate?: string;
    barber_id?: string;
  }>;
}

export default async function RelatorioBarbeirosPage({ searchParams }: PageProps) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Buscar a barbearia do dono
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id, name")
    .eq("owner_id", user.id)
    .single();

  if (!shop) redirect("/onboarding");

  // Obter filtros da URL
  const params = await searchParams;
  const periodo = params.periodo || "mes";
  const selectedBarberId = params.barber_id;

  const now = new Date();
  let startDate = new Date();
  let endDate = new Date();

  if (periodo === "hoje") {
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);
  } else if (periodo === "semana") {
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1); // segunda-feira
    startDate = new Date(now.setDate(diff));
    startDate.setHours(0, 0, 0, 0);
    endDate = new Date();
    endDate.setHours(23, 59, 59, 999);
  } else if (periodo === "mes") {
    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  } else if (periodo === "personalizado" && params.de && params.ate) {
    startDate = new Date(params.de);
    endDate = new Date(params.ate);
    endDate.setHours(23, 59, 59, 999);
  } else {
    // Padrão: mês atual
    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  }

  // Buscar todos os barbeiros
  const { data: barbersList } = await supabase
    .from("barbers")
    .select("*")
    .eq("barbershop_id", shop.id);

  // Buscar agendamentos concluídos
  const { data: appointments } = await supabase
    .from("appointments")
    .select(`
      id,
      start_time,
      status,
      service:services(name, price),
      barber:barbers(id, name, commission_percentage)
    `)
    .eq("barbershop_id", shop.id)
    .eq("status", "concluido")
    .gte("start_time", startDate.toISOString())
    .lte("start_time", endDate.toISOString());

  // Mapear dados
  const barberStats: Record<string, {
    id: string;
    name: string;
    commission_percentage: number;
    appointments_count: number;
    total_revenue: number;
    commission_amount: number;
    net_amount: number;
  }> = {};

  if (barbersList) {
    for (const b of barbersList) {
      barberStats[b.id] = {
        id: b.id,
        name: b.name || "Sem nome",
        commission_percentage: b.commission_percentage || 50.00,
        appointments_count: 0,
        total_revenue: 0,
        commission_amount: 0,
        net_amount: 0
      };
    }
  }

  if (appointments) {
    for (const app of appointments) {
      const barberData = app.barber as any;
      const serviceData = app.service as any;
      if (barberData) {
        const bId = barberData.id;
        const price = Number(serviceData?.price || 0);
        const commissionPct = barberData.commission_percentage || 50.00;
        const comm = price * (commissionPct / 100.0);

        if (!barberStats[bId]) {
          barberStats[bId] = {
            id: bId,
            name: barberData.name || "Sem nome",
            commission_percentage: commissionPct,
            appointments_count: 0,
            total_revenue: 0,
            commission_amount: 0,
            net_amount: 0
          };
        }

        barberStats[bId].appointments_count += 1;
        barberStats[bId].total_revenue += price;
        barberStats[bId].commission_amount += comm;
        barberStats[bId].net_amount += (price - comm);
      }
    }
  }

  const statsArray = Object.values(barberStats).sort((a, b) => b.total_revenue - a.total_revenue);

  // Dados do barbeiro selecionado para fechamento
  const selectedBarber = selectedBarberId ? barberStats[selectedBarberId] : null;

  // Lógica de fechamento no submit
  const handleCloseMonthAction = async () => {
    "use server";
    if (!selectedBarber) return;
    await closeMonth(
      selectedBarber.id,
      startDate.toISOString().split('T')[0],
      endDate.toISOString().split('T')[0],
      selectedBarber.appointments_count,
      selectedBarber.total_revenue,
      selectedBarber.commission_percentage,
      selectedBarber.commission_amount
    );
  };

  return (
    <div className="space-y-8 max-w-6xl relative">
      {/* Estilo CSS especial para Impressão */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body * {
            visibility: hidden;
          }
          .print-area, .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100% !important;
            max-width: 100% !important;
            background: white !important;
            color: black !important;
            padding: 40px !important;
            border: 1px solid #ddd !important;
            border-radius: 0px !important;
            box-shadow: none !important;
          }
          .print-area input, .print-area button, .print-area form, .print-area .no-print {
            display: none !important;
          }
          .print-title {
            color: black !important;
          }
        }
      `}} />

      <div className="no-print">
        <h1 className="text-3xl font-bold font-heading flex items-center gap-3">
          <Users className="w-7 h-7 text-primary" />
          Relatório por Barbeiro
        </h1>
        <p className="text-muted-foreground mt-2">
          Visualize a performance da equipe, compare faturamentos e consolide pagamentos mensais.
        </p>
      </div>

      {/* Filtros de Período */}
      <div className="no-print flex flex-wrap gap-3 bg-card/20 p-2.5 rounded-xl border border-white/5 w-fit">
        <Link href={`/dashboard/financeiro/barbeiros?periodo=hoje${selectedBarberId ? `&barber_id=${selectedBarberId}` : ''}`}>
          <Button variant={periodo === "hoje" ? "primary" : "ghost"} size="sm">Hoje</Button>
        </Link>
        <Link href={`/dashboard/financeiro/barbeiros?periodo=semana${selectedBarberId ? `&barber_id=${selectedBarberId}` : ''}`}>
          <Button variant={periodo === "semana" ? "primary" : "ghost"} size="sm">Semana</Button>
        </Link>
        <Link href={`/dashboard/financeiro/barbeiros?periodo=mes${selectedBarberId ? `&barber_id=${selectedBarberId}` : ''}`}>
          <Button variant={periodo === "mes" ? "primary" : "ghost"} size="sm">Mês Atual</Button>
        </Link>
        
        {/* Formulário de Período Personalizado */}
        <form className="flex items-center gap-2 pl-3 border-l border-white/10">
          <input type="hidden" name="periodo" value="personalizado" />
          {selectedBarberId && <input type="hidden" name="barber_id" value={selectedBarberId} />}
          <input 
            type="date" 
            name="de" 
            defaultValue={params.de || startDate.toISOString().split('T')[0]}
            className="bg-black/50 border border-white/10 rounded-md p-1.5 text-xs text-white focus:outline-none" 
          />
          <span className="text-xs text-muted-foreground">até</span>
          <input 
            type="date" 
            name="ate" 
            defaultValue={params.ate || endDate.toISOString().split('T')[0]}
            className="bg-black/50 border border-white/10 rounded-md p-1.5 text-xs text-white focus:outline-none" 
          />
          <Button type="submit" variant="outline" size="sm" className="h-8">Filtrar</Button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tabela de Estatísticas e Rankings */}
        <div className="no-print lg:col-span-2 space-y-6">
          <Card className="p-6 bg-card/40 border-white/5">
            <h2 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" /> Desempenho no Período
            </h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-xs text-muted-foreground uppercase font-bold">
                    <th className="pb-3 pr-2">Posição</th>
                    <th className="pb-3">Barbeiro</th>
                    <th className="pb-3 text-center">Atendimentos</th>
                    <th className="pb-3 text-right">Faturamento</th>
                    <th className="pb-3 text-right">Comissão</th>
                    <th className="pb-3 pr-2 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {statsArray.map((barber, i) => {
                    const isSelected = selectedBarberId === barber.id;
                    const positionIcon = i === 0 
                      ? <Trophy className="w-5 h-5 text-yellow-500 inline mr-1" />
                      : i === 1 
                      ? <Award className="w-5 h-5 text-slate-300 inline mr-1" />
                      : <span className="text-muted-foreground font-bold w-5 inline-block text-center mr-1">{i + 1}º</span>;

                    return (
                      <tr 
                        key={barber.id} 
                        className={`border-b border-white/5 text-sm hover:bg-white/5 transition-colors cursor-pointer ${
                          isSelected ? "bg-white/5 border-l-2 border-l-primary" : ""
                        }`}
                      >
                        <td className="py-4 pr-2 font-medium">{positionIcon}</td>
                        <td className="py-4 font-bold text-foreground">{barber.name}</td>
                        <td className="py-4 text-center font-medium text-muted-foreground">{barber.appointments_count}</td>
                        <td className="py-4 text-right font-bold text-foreground">R$ {barber.total_revenue.toFixed(2)}</td>
                        <td className="py-4 text-right text-primary font-medium">R$ {barber.commission_amount.toFixed(2)} ({barber.commission_percentage}%)</td>
                        <td className="py-4 text-right pr-2">
                          <Link href={`/dashboard/financeiro/barbeiros?periodo=${periodo}${params.de ? `&de=${params.de}` : ''}${params.ate ? `&ate=${params.ate}` : ''}&barber_id=${barber.id}`}>
                            <Button variant="ghost" size="sm" className="h-8 p-2 rounded-lg">
                              <ChevronRight className="w-4 h-4 text-primary" />
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Card de Fechamento Individual */}
        <div className="lg:col-span-1">
          {selectedBarber ? (
            <Card className="p-6 bg-card border-primary/20 shadow-2xl relative overflow-hidden print-area">
              {/* Marca D'Água decorativa ou estilo de cabeçalho na impressão */}
              <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] bg-primary/5 blur-[50px] rounded-full pointer-events-none no-print" />
              
              <div className="border-b border-white/10 pb-4 mb-6 text-center">
                <span className="text-[10px] text-primary uppercase font-bold tracking-wider no-print">Consolidação de Contas</span>
                <h3 className="text-2xl font-bold font-heading text-primary print-title mt-1">Fechamento Mensal</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Período: {startDate.toLocaleDateString('pt-BR')} até {endDate.toLocaleDateString('pt-BR')}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-muted-foreground">Barbearia:</span>
                  <span className="font-bold text-foreground">{shop.name}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-muted-foreground">Profissional:</span>
                  <span className="font-bold text-foreground">{selectedBarber.name}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-muted-foreground">Atendimentos:</span>
                  <span className="font-bold text-foreground">{selectedBarber.appointments_count}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-muted-foreground">Faturamento Total:</span>
                  <span className="font-bold text-foreground">R$ {selectedBarber.total_revenue.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-muted-foreground">Comissão:</span>
                  <span className="font-bold text-primary">{selectedBarber.commission_percentage}%</span>
                </div>
                
                <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 text-center mt-6">
                  <span className="text-xs text-primary font-bold uppercase tracking-wider block mb-1">Valor a Receber</span>
                  <p className="text-3xl font-bold font-heading text-primary">R$ {selectedBarber.commission_amount.toFixed(2)}</p>
                </div>
              </div>

              {/* Área de assinaturas visível na impressão */}
              <div className="hidden print:block mt-16 pt-8 border-t border-black/10">
                <div className="grid grid-cols-2 gap-8 text-center text-xs">
                  <div className="space-y-8">
                    <div className="border-b border-black/40 w-4/5 mx-auto"></div>
                    <p className="font-bold">{selectedBarber.name}</p>
                    <p className="text-[10px] text-muted-foreground">Profissional (Assinatura)</p>
                  </div>
                  <div className="space-y-8">
                    <div className="border-b border-black/40 w-4/5 mx-auto"></div>
                    <p className="font-bold">{shop.name}</p>
                    <p className="text-[10px] text-muted-foreground">Administrador (Assinatura)</p>
                  </div>
                </div>
              </div>

              <div className="no-print space-y-3 mt-6">
                {/* Botão nativo para imprimir usando a regra javascript */}
                <a 
                  href="javascript:window.print()" 
                  className="w-full h-11 inline-flex items-center justify-center rounded-md font-medium bg-primary text-primary-foreground hover:bg-primary/95 transition-colors gap-2"
                >
                  <Printer className="w-5 h-5" /> Imprimir / PDF
                </a>
                
                {/* Botão de fechamento para salvar como pago */}
                <form action={handleCloseMonthAction}>
                  <Button type="submit" variant="outline" className="w-full h-11 border-white/10 flex items-center justify-center gap-2">
                    <CheckSquare className="w-5 h-5 text-emerald-400" /> Marcar como Pago / Consolidar
                  </Button>
                </form>
              </div>
            </Card>
          ) : (
            <Card className="p-6 bg-card/20 border-white/5 text-center py-12">
              <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-1">Fechamento Individual</h3>
              <p className="text-muted-foreground text-sm">
                Selecione um barbeiro na tabela ao lado para visualizar os detalhes, gerar o fechamento mensal e imprimir o relatório.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
