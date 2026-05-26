import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, Clock, MapPin, Scissors, User } from "lucide-react";
import Link from "next/link";

export default async function PublicBookingPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const supabase = await createClient();

  // 1. Fetch barbershop by slug
  const { data: shop } = await supabase
    .from("barbershops")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (!shop) {
    return notFound();
  }

  // 2. Fetch services for this shop
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("barbershop_id", shop.id);

  // 3. Fetch active barbers for this shop
  const { data: barbers } = await supabase
    .from("barbers")
    .select("id, specialty, name, profile:profiles(full_name)")
    .eq("barbershop_id", shop.id)
    .eq("is_active", true);

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pb-24">
      {/* Background Decorativo */}
      <div className="absolute top-0 w-full h-[400px] bg-gradient-to-b from-primary/10 to-background pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Header da Barbearia */}
      <div className="relative z-10 max-w-3xl mx-auto pt-16 px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-24 h-24 rounded-2xl bg-black border border-white/10 shadow-2xl flex items-center justify-center mb-6 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
             <Scissors className="w-10 h-10 text-primary relative z-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">{shop.name}</h1>
          {shop.address && (
            <p className="text-muted-foreground flex items-center gap-2 justify-center">
              <MapPin className="w-4 h-4 text-primary" /> {shop.address}
            </p>
          )}
        </div>

        {/* Serviços Disponíveis */}
        <div className="space-y-6 mb-12">
          <h2 className="text-2xl font-bold font-heading flex items-center gap-2">
            <Scissors className="w-5 h-5 text-primary" /> Escolha o Serviço
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services && services.length > 0 ? (
              services.map((service) => (
                <label key={service.id} className="relative cursor-pointer">
                  <input type="radio" name="service" className="peer sr-only" />
                  <Card className="p-4 bg-black/40 border-white/10 hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg">{service.name}</h4>
                      <span className="font-bold text-primary">R$ {service.price}</span>
                    </div>
                    {service.description && <p className="text-sm text-muted-foreground mb-3">{service.description}</p>}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" /> {service.duration_minutes} min
                    </div>
                  </Card>
                </label>
              ))
            ) : (
              <div className="col-span-full p-8 text-center border border-dashed border-white/10 rounded-xl bg-white/5 text-muted-foreground">
                Nenhum serviço cadastrado ainda.
              </div>
            )}
          </div>
        </div>

        {/* Profissionais */}
        <div className="space-y-6 mb-12">
          <h2 className="text-2xl font-bold font-heading flex items-center gap-2">
            <User className="w-5 h-5 text-primary" /> Profissional
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <label className="relative cursor-pointer">
              <input type="radio" name="barber" className="peer sr-only" defaultChecked />
              <Card className="p-4 bg-black/40 border-white/10 hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-3">
                  <Scissors className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium text-sm">Qualquer um</h4>
                <p className="text-xs text-muted-foreground mt-1">Mais horários</p>
              </Card>
            </label>

            {barbers?.map((barber) => {
              // @ts-ignore
              const displayName = barber.name || barber.profile?.full_name || 'Barbeiro';
              return (
                <label key={barber.id} className="relative cursor-pointer">
                  <input type="radio" name="barber" className="peer sr-only" />
                  <Card className="p-4 bg-black/40 border-white/10 hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3 uppercase font-bold text-lg">
                      {displayName.charAt(0)}
                    </div>
                    <h4 className="font-medium text-sm line-clamp-1">{displayName}</h4>
                    <p className="text-xs text-primary mt-1">{barber.specialty || 'Geral'}</p>
                  </Card>
                </label>
              );
            })}
          </div>
        </div>

        {/* Calendário e Horários (Preview Estático para o Flow) */}
        <div className="space-y-6 mb-12">
          <h2 className="text-2xl font-bold font-heading flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" /> Data e Horário
          </h2>
          
          <Card className="p-6 bg-black/40 border-white/10 text-center text-muted-foreground">
            A integração completa de datas e horários disponíveis será carregada após o login.
          </Card>
        </div>

        {/* Botão de Agendar */}
        <div className="sticky bottom-6 z-50">
          <Card className="p-4 bg-black/80 backdrop-blur-xl border-primary/30 shadow-[0_0_50px_rgba(212,175,55,0.15)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left w-full sm:w-auto hidden sm:block">
              <p className="text-sm text-muted-foreground">Total estimado</p>
              <p className="text-xl font-bold font-heading text-primary">Selecione opções</p>
            </div>
            <Link href="/login" className="w-full sm:w-auto">
              <Button size="lg" variant="primary" className="w-full shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                Fazer Login e Agendar
              </Button>
            </Link>
          </Card>
        </div>

      </div>
    </main>
  );
}
