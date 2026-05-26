import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Plus, Scissors, Trash } from "lucide-react";
import { createService, deleteService } from "@/app/actions/admin";

export default async function ServicosPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Buscar barbearia do dono
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("owner_id", user?.id)
    .single();

  // Buscar serviços
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("barbershop_id", shop?.id);

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-heading">Serviços</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie os serviços oferecidos na sua barbearia.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Formulário de Criação */}
        <Card className="p-6 bg-card/40 border-white/5 h-fit">
          <h2 className="text-xl font-bold mb-4">Novo Serviço</h2>
          <form action={createService} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Nome do Serviço</label>
              <input 
                name="name" 
                required 
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white" 
                placeholder="Ex: Corte Degrade" 
              />
            </div>
            <div>
              <label className="text-sm font-medium">Descrição</label>
              <input 
                name="description" 
                className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white" 
                placeholder="Ex: Corte na máquina e tesoura" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Preço (R$)</label>
                <input 
                  name="price" 
                  type="number" 
                  step="0.01" 
                  required 
                  className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white" 
                  placeholder="35.00" 
                />
              </div>
              <div>
                <label className="text-sm font-medium">Tempo (min)</label>
                <input 
                  name="duration" 
                  type="number" 
                  required 
                  className="w-full mt-1 bg-black/50 border border-white/10 rounded-md p-2 text-white" 
                  placeholder="45" 
                />
              </div>
            </div>
            <Button type="submit" variant="primary" className="w-full">
              <Plus className="w-4 h-4 mr-2" /> Adicionar Serviço
            </Button>
          </form>
        </Card>

        {/* Lista de Serviços */}
        <div className="md:col-span-2 space-y-4">
          {services && services.length > 0 ? (
            services.map(service => (
              <Card key={service.id} className="p-4 bg-black/40 border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Scissors className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{service.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                      <span className="text-primary font-medium">R$ {service.price}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {service.duration_minutes} min</span>
                    </p>
                  </div>
                </div>
                <form action={async () => {
                  "use server";
                  await deleteService(service.id);
                }}>
                  <Button type="submit" variant="outline" size="sm" className="text-red-500 border-red-500/20 hover:bg-red-500/10">
                    <Trash className="w-4 h-4" />
                  </Button>
                </form>
              </Card>
            ))
          ) : (
            <div className="p-8 text-center border border-dashed border-white/10 rounded-xl bg-white/5 text-muted-foreground">
              Nenhum serviço cadastrado. Adicione seu primeiro serviço ao lado.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
