import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Trash, User } from "lucide-react";
import { inviteBarber, removeBarber } from "@/app/actions/admin";

export default async function EquipePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Buscar barbearia do dono
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", user?.id)
    .single();

  // Buscar barbeiros
  const { data: barbers } = await supabase
    .from("barbers")
    .select("*")
    .eq("barbershop_id", shop?.id);

  // Buscar serviços
  const { data: services } = await supabase
    .from("services")
    .select("id, name")
    .eq("barbershop_id", shop?.id);

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-heading">Equipe</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie os barbeiros que trabalham na sua barbearia.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Formulário de Criação */}
        <Card className="p-6 bg-card/40 border-white/5 h-fit">
          <h2 className="text-xl font-bold mb-4">Adicionar Barbeiro</h2>
          <form action={inviteBarber} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Nome do Barbeiro</label>
              <input 
                name="name" 
                required 
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white" 
                placeholder="Ex: João Silva" 
              />
            </div>
            <div>
              <label className="text-sm font-medium">Especialidade (Opcional)</label>
              <input 
                name="specialty" 
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white" 
                placeholder="Ex: Especialista em Degradê" 
              />
            </div>
            
            <div>
              <label className="text-sm font-medium block mb-1">Horário de Trabalho (Seg a Sex)</label>
              <div className="flex items-center gap-2">
                <input 
                  type="time" 
                  name="start_time" 
                  defaultValue="09:00" 
                  className="w-full bg-black/50 border border-white/10 rounded-md p-2 text-white" 
                  required
                />
                <span className="text-muted-foreground">até</span>
                <input 
                  type="time" 
                  name="end_time" 
                  defaultValue="18:00" 
                  className="w-full bg-black/50 border border-white/10 rounded-md p-2 text-white" 
                  required
                />
              </div>
            </div>

            {services && services.length > 0 && (
              <div>
                <label className="text-sm font-medium mb-2 block">Serviços que realiza</label>
                <div className="space-y-2 max-h-40 overflow-y-auto p-2 bg-black/20 rounded-md border border-white/5">
                  {services.map(service => (
                    <label key={service.id} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        name="services" 
                        value={service.id} 
                        className="rounded border-white/10 bg-black/50 text-primary focus:ring-primary" 
                      />
                      <span className="text-sm">{service.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <Button type="submit" variant="primary" className="w-full">
              <Plus className="w-4 h-4 mr-2" /> Adicionar à Equipe
            </Button>
          </form>
        </Card>

        {/* Lista de Barbeiros */}
        <div className="md:col-span-2 space-y-4">
          {barbers && barbers.length > 0 ? (
            barbers.map(barber => (
              <Card key={barber.id} className="p-4 bg-black/40 border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center uppercase font-bold text-xl">
                    {barber.name?.charAt(0) || <User className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{barber.name || 'Sem nome'}</h3>
                    <p className="text-sm text-primary font-medium mt-1">
                      {barber.specialty || 'Geral'}
                    </p>
                  </div>
                </div>
                <form action={async () => {
                  "use server";
                  await removeBarber(barber.id);
                }}>
                  <Button type="submit" variant="outline" size="sm" className="text-red-500 border-red-500/20 hover:bg-red-500/10">
                    <Trash className="w-4 h-4" />
                  </Button>
                </form>
              </Card>
            ))
          ) : (
            <div className="p-8 text-center border border-dashed border-white/10 rounded-xl bg-white/5 text-muted-foreground">
              Sua equipe está vazia. Adicione o primeiro barbeiro ao lado.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
