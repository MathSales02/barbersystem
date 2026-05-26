import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, TrendingUp, Users, DollarSign, ArrowUpRight } from "lucide-react";
import { createClient } from "@/utils/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Buscar a barbearia do usuário logado
  const { data: shop } = await supabase
    .from('barbershops')
    .select('id')
    .eq('owner_id', user?.id)
    .single();

  // Buscar próximos agendamentos reais
  let upcomingAppointments: any[] = [];
  let totalAppointments = 0;
  
  if (shop) {
    const { data: appointments } = await supabase
      .from('appointments')
      .select(`
        id,
        start_time,
        status,
        service:services(name),
        barber:barbers(profile:profiles(full_name)),
        client:profiles!client_id(full_name)
      `)
      .eq('barbershop_id', shop.id)
      .gte('start_time', new Date().toISOString())
      .order('start_time', { ascending: true })
      .limit(5);

    if (appointments) upcomingAppointments = appointments;

    const { count } = await supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .eq('barbershop_id', shop.id);
      
    totalAppointments = count || 0;
  }

  // Métricas temporárias (serão calculadas dinamicamente com base nos agendamentos reais futuramente)
  const metrics = [
    { title: "Faturamento", value: "R$ 0,00", change: "0%", icon: DollarSign },
    { title: "Agendamentos", value: totalAppointments.toString(), change: "0%", icon: Clock },
    { title: "Novos Clientes", value: "0", change: "0%", icon: Users },
    { title: "Taxa de Retenção", value: "0%", change: "0%", icon: TrendingUp },
  ];

  return (
    <div className="space-y-8">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <Card key={i} className="p-6 bg-card/40 border-white/5 hover:bg-white/5 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <metric.icon className="w-5 h-5" />
              </div>
              <div className="flex items-center text-emerald-400 text-sm font-medium">
                {metric.change} <ArrowUpRight className="w-4 h-4 ml-1" />
              </div>
            </div>
            <h3 className="text-muted-foreground text-sm font-medium">{metric.title}</h3>
            <p className="text-3xl font-bold font-heading mt-1">{metric.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Next Appointments */}
        <Card className="col-span-1 lg:col-span-2 p-6 bg-card/40 border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold font-heading">Próximos Agendamentos</h3>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">Ver agenda completa</Button>
          </div>
          
          <div className="space-y-4">
            {upcomingAppointments.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Clock className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>Nenhum agendamento futuro encontrado.</p>
              </div>
            ) : (
              upcomingAppointments.map((app, i) => {
                const date = new Date(app.start_time);
                const timeStr = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
                
                return (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex flex-col items-center justify-center">
                        <span className="text-xs text-muted-foreground">Hoje</span>
                        <span className="font-bold text-primary">{timeStr}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{app.client?.full_name || 'Cliente'}</h4>
                        <p className="text-sm text-muted-foreground">{app.service?.name || 'Serviço'} com {app.barber?.profile?.full_name || 'Barbeiro'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${
                        app.status === 'confirmado' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                        app.status === 'cancelado' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                        'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                      }`}>
                        {app.status}
                      </span>
                      <Button variant="outline" size="sm" className="h-8 border-white/10">Detalhes</Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        {/* Quick Actions / Activity */}
        <Card className="col-span-1 p-6 bg-card/40 border-white/5">
          <h3 className="text-xl font-bold font-heading mb-6">Ações Rápidas</h3>
          <div className="space-y-3">
            <Button variant="primary" className="w-full justify-start h-12 px-4 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
              + Novo Agendamento
            </Button>
            <Button variant="glass" className="w-full justify-start h-12 px-4">
              Adicionar Cliente
            </Button>
            <Button variant="glass" className="w-full justify-start h-12 px-4">
              Bloquear Horário
            </Button>
          </div>

          <h3 className="text-lg font-bold font-heading mt-10 mb-4">Desempenho Semanal</h3>
          <div className="h-40 w-full flex items-end justify-between gap-2 pb-2 opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* Gráfico de barras temporário */}
            {[0, 0, 0, 0, 0, 0, 0].map((height, i) => (
              <div key={i} className="w-full bg-white/5 rounded-t-sm relative group cursor-pointer hover:bg-white/10 transition-colors" style={{ height: '100%' }}>
                <div 
                  className="absolute bottom-0 w-full bg-primary/80 rounded-t-sm group-hover:bg-primary transition-colors"
                  style={{ height: `${height}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-muted-foreground px-1 mt-2">
            <span>Seg</span>
            <span>Ter</span>
            <span>Qua</span>
            <span>Qui</span>
            <span>Sex</span>
            <span>Sáb</span>
            <span>Dom</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
