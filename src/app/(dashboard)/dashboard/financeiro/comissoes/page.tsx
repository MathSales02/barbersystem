import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Coins, User, Save, ToggleLeft, ToggleRight } from "lucide-react";
import { updateBarberCommission, updateBarberStatus } from "@/app/actions/admin";
import { redirect } from "next/navigation";

export default async function ComissoesPage() {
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

  // Buscar barbeiros
  const { data: barbers } = await supabase
    .from("barbers")
    .select("*")
    .eq("barbershop_id", shop.id)
    .order("name", { ascending: true });

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold font-heading flex items-center gap-3">
          <Coins className="w-7 h-7 text-primary" />
          Gestão de Comissões
        </h1>
        <p className="text-muted-foreground mt-2">
          Defina o percentual de comissão de cada profissional e controle o status ativo na barbearia.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {!barbers || barbers.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-white/10 rounded-xl bg-white/5 text-muted-foreground">
            Nenhum barbeiro cadastrado. Adicione barbeiros na seção de Equipe primeiro.
          </div>
        ) : (
          barbers.map((barber) => {
            const newStatus = !barber.is_active;
            const handleToggleStatus = updateBarberStatus.bind(null, barber.id, newStatus);
            
            const handleSaveCommission = async (formData: FormData) => {
              "use server";
              const percentage = parseFloat(formData.get("percentage") as string);
              if (isNaN(percentage) || percentage < 0 || percentage > 100) return;
              await updateBarberCommission(barber.id, percentage);
            };

            return (
              <Card key={barber.id} className="p-6 bg-card/40 border-white/5 hover:bg-card/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center uppercase font-bold text-xl text-primary border border-primary/20 shrink-0">
                    {barber.name?.charAt(0) || <User className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{barber.name || "Sem nome"}</h3>
                    <p className="text-sm text-muted-foreground">
                      {barber.specialty || "Profissional"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  {/* Status Toggle Form */}
                  <form action={handleToggleStatus} className="flex items-center">
                    <Button 
                      type="submit" 
                      variant="glass" 
                      className={`h-10 px-4 rounded-lg flex items-center gap-2 text-sm font-medium w-full justify-between sm:justify-start ${
                        barber.is_active 
                          ? "text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 border-emerald-500/20" 
                          : "text-red-400 bg-red-500/5 hover:bg-red-500/10 border-red-500/20"
                      }`}
                    >
                      {barber.is_active ? (
                        <>
                          <ToggleRight className="w-5 h-5 text-emerald-400 shrink-0" />
                          <span>Barbeiro Ativo</span>
                        </>
                      ) : (
                        <>
                          <ToggleLeft className="w-5 h-5 text-red-400 shrink-0" />
                          <span>Barbeiro Inativo</span>
                        </>
                      )}
                    </Button>
                  </form>

                  {/* Commission Edit Form */}
                  <form action={handleSaveCommission} className="flex items-center gap-2 border border-white/5 bg-black/30 p-1.5 rounded-lg">
                    <input 
                      type="number" 
                      name="percentage" 
                      defaultValue={barber.commission_percentage || 50} 
                      min="0" 
                      max="100" 
                      required
                      className="w-16 bg-transparent border-none text-white text-center font-bold text-lg focus:outline-none" 
                    />
                    <span className="text-muted-foreground font-medium text-sm mr-2">% comissão</span>
                    <Button type="submit" variant="primary" size="sm" className="h-8 shadow-none bg-primary/20 hover:bg-primary text-primary hover:text-black">
                      <Save className="w-3.5 h-3.5 mr-1" /> Salvar
                    </Button>
                  </form>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
