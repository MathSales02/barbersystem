import { createClient } from "@/utils/supabase/server";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Phone, Calendar, User, Search, RefreshCw } from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";

interface PageProps {
  searchParams: Promise<{ search?: string }>;
}

export default async function ClientesPage(props: PageProps) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Buscar a barbearia do dono
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", user.id)
    .single();

  if (!shop) redirect("/onboarding");

  // Obter o parâmetro de busca
  const params = await props.searchParams;
  const search = params.search || "";

  // Buscar agendamentos com dados dos perfis dos clientes
  const { data: appointments, error } = await supabase
    .from("appointments")
    .select(`
      client_id,
      start_time,
      client:profiles!client_id(full_name, phone)
    `)
    .eq("barbershop_id", shop.id);

  if (error) {
    console.error("Erro ao buscar clientes:", error.message);
  }

  // Agrupar estatísticas por cliente
  const clientStats: Record<string, {
    id: string;
    name: string;
    phone: string;
    totalAppointments: number;
    lastAppointment: string;
  }> = {};

  appointments?.forEach(app => {
    const clientId = app.client_id;
    if (!clientId) return;
    const clientData = app.client as any;

    if (!clientStats[clientId]) {
      clientStats[clientId] = {
        id: clientId,
        name: clientData?.full_name || "Cliente sem Nome",
        phone: clientData?.phone || "Telefone não informado",
        totalAppointments: 0,
        lastAppointment: app.start_time
      };
    }

    clientStats[clientId].totalAppointments += 1;
    if (new Date(app.start_time) > new Date(clientStats[clientId].lastAppointment)) {
      clientStats[clientId].lastAppointment = app.start_time;
    }
  });

  // Converter para array e aplicar o filtro de busca
  let clientsArray = Object.values(clientStats).sort((a, b) => b.totalAppointments - a.totalAppointments);

  if (search) {
    const term = search.toLowerCase();
    clientsArray = clientsArray.filter(c => 
      c.name.toLowerCase().includes(term) || 
      c.phone.toLowerCase().includes(term)
    );
  }

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading flex items-center gap-3">
            <Users className="w-7 h-7 text-primary" />
            Clientes
          </h1>
          <p className="text-muted-foreground mt-2">
            Base de clientes atendidos na barbearia e histórico de relacionamento.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/clientes">
            <Button variant="ghost" size="sm" className="h-10 px-3 hover:bg-white/5 text-muted-foreground hover:text-foreground">
              <RefreshCw className="w-4 h-4 mr-2" /> Limpar Filtro
            </Button>
          </Link>
        </div>
      </div>

      {/* Barra de Filtros */}
      <Card className="p-4 bg-card/30 border-white/5">
        <form method="GET" action="/dashboard/clientes" className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              name="search" 
              placeholder="Buscar cliente por nome ou telefone..." 
              defaultValue={search}
              className="w-full pl-10 pr-4 py-2.5 bg-black/50 border border-white/10 rounded-lg text-white text-sm placeholder-white/20 focus:border-primary/50 focus:outline-none transition-colors"
            />
          </div>
          <Button type="submit" variant="primary" className="h-11 px-6 shadow-none">
            Buscar Cliente
          </Button>
        </form>
      </Card>

      {/* Listagem */}
      <div className="grid grid-cols-1 gap-4">
        {clientsArray.length === 0 ? (
          <Card className="p-12 text-center border-dashed border-white/10 bg-white/5 rounded-2xl">
            <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-1">Nenhum cliente encontrado</h3>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              {search 
                ? "Nenhum cliente atende aos critérios da busca. Tente buscar por outros termos."
                : "Clientes aparecerão aqui automaticamente após realizarem agendamentos na barbearia."
              }
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {/* Mobile List (Hidden on md+) */}
            <div className="grid grid-cols-1 gap-3 md:hidden">
              {clientsArray.map((client) => {
                const lastAppDate = new Date(client.lastAppointment).toLocaleDateString('pt-BR', {
                  day: '2-digit', month: 'short', year: 'numeric'
                });
                return (
                  <Card key={client.id} className="p-4 bg-black/40 border-white/5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center uppercase font-bold text-sm text-primary border border-primary/10 shrink-0">
                          {client.name.charAt(0)}
                        </div>
                        <span className="font-bold text-foreground truncate">{client.name}</span>
                      </div>
                      <span className="font-medium bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider shrink-0 ml-2">
                        {client.totalAppointments} {client.totalAppointments === 1 ? 'visita' : 'visitas'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-white/5">
                       <span className="flex items-center gap-1.5 truncate pr-2">
                         <Phone className="w-3.5 h-3.5 text-primary shrink-0" /> <span className="truncate">{client.phone}</span>
                       </span>
                       <span className="flex items-center gap-1.5 shrink-0">
                         <Calendar className="w-3.5 h-3.5 text-primary" /> {lastAppDate}
                       </span>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Desktop Table (Hidden on small screens) */}
            <Card className="hidden md:block p-6 bg-card/40 border-white/5">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-xs text-muted-foreground uppercase font-bold">
                      <th className="pb-3">Cliente</th>
                      <th className="pb-3">Contato</th>
                      <th className="pb-3 text-center">Visitas Totais</th>
                      <th className="pb-3 text-right">Último Atendimento</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clientsArray.map((client) => {
                      const lastAppDate = new Date(client.lastAppointment).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      });

                      return (
                        <tr key={client.id} className="border-b border-white/5 text-sm hover:bg-white/5 transition-colors">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center uppercase font-bold text-sm text-primary border border-primary/10">
                                {client.name.charAt(0)}
                              </div>
                              <span className="font-bold text-foreground">{client.name}</span>
                            </div>
                          </td>
                          <td className="py-4">
                            <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                              <Phone className="w-3.5 h-3.5 text-primary shrink-0" /> {client.phone}
                            </span>
                          </td>
                          <td className="py-4 text-center">
                            <span className="font-medium bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full text-xs">
                              {client.totalAppointments} {client.totalAppointments === 1 ? 'visita' : 'visitas'}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            <span className="text-muted-foreground flex items-center gap-1.5 justify-end text-xs font-medium">
                              <Calendar className="w-3.5 h-3.5 text-primary" /> {lastAppDate}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
