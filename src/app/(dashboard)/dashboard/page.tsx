import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, TrendingUp, Users, DollarSign, ArrowUpRight } from "lucide-react";

export default function DashboardPage() {
  const metrics = [
    { title: "Faturamento", value: "R$ 12.450", change: "+15%", icon: DollarSign },
    { title: "Agendamentos", value: "145", change: "+8%", icon: Clock },
    { title: "Novos Clientes", value: "32", change: "+12%", icon: Users },
    { title: "Taxa de Retenção", value: "85%", change: "+2%", icon: TrendingUp },
  ];

  const upcomingAppointments = [
    { client: "Lucas Silva", service: "Corte + Barba", time: "14:00", status: "Confirmado", barber: "Marcos" },
    { client: "João Pedro", service: "Corte Degradê", time: "14:45", status: "Confirmado", barber: "Rafael" },
    { client: "André Souza", service: "Pigmentação", time: "15:30", status: "Pendente", barber: "Marcos" },
    { client: "Felipe Costa", service: "Corte Infantil", time: "16:00", status: "Confirmado", barber: "Rafael" },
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
            {upcomingAppointments.map((app, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex flex-col items-center justify-center">
                    <span className="text-xs text-muted-foreground">Hoje</span>
                    <span className="font-bold text-primary">{app.time}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{app.client}</h4>
                    <p className="text-sm text-muted-foreground">{app.service} com {app.barber}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    app.status === 'Confirmado' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                  }`}>
                    {app.status}
                  </span>
                  <Button variant="outline" size="sm" className="h-8 border-white/10">Detalhes</Button>
                </div>
              </div>
            ))}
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
          <div className="h-40 w-full flex items-end justify-between gap-2 pb-2">
            {/* Gráfico de barras simulado */}
            {[40, 70, 45, 90, 65, 80, 50].map((height, i) => (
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
