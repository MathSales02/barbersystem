import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { Calendar } from "lucide-react";
import { AvailabilityManager } from "@/components/availability-manager";

async function getShopData(supabase: Awaited<ReturnType<typeof createClient>>, userId: string) {
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id, name")
    .eq("owner_id", userId)
    .single();
  return shop;
}

export default async function AgendaPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const shop = await getShopData(supabase, user.id);
  if (!shop) redirect("/onboarding");

  // Buscar barbeiros
  const { data: barbers } = await supabase
    .from("barbers")
    .select("id, name, specialty")
    .eq("barbershop_id", shop.id)
    .eq("is_active", true);

  // Buscar disponibilidades existentes
  const { data: availabilities } = await supabase
    .from("barber_availability")
    .select("*")
    .eq("barbershop_id", shop.id);

  // Agrupar por barbeiro
  const availabilityByBarber: Record<string, {
    day_of_week: number;
    start_time: string;
    end_time: string;
    is_active: boolean;
  }[]> = {};

  if (availabilities) {
    for (const avail of availabilities) {
      if (!availabilityByBarber[avail.barber_id]) {
        availabilityByBarber[avail.barber_id] = [];
      }
      availabilityByBarber[avail.barber_id].push({
        day_of_week: avail.day_of_week,
        start_time: avail.start_time,
        end_time: avail.end_time,
        is_active: avail.is_active,
      });
    }
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-heading flex items-center gap-3">
          <Calendar className="w-7 h-7 text-primary" />
          Agenda & Disponibilidade
        </h1>
        <p className="text-muted-foreground mt-2">
          Configure os dias e horários de trabalho de cada barbeiro.
        </p>
      </div>

      {!barbers || barbers.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-white/10 rounded-xl bg-white/5">
          <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            Você precisa cadastrar barbeiros primeiro.
          </p>
          <a
            href="/dashboard/equipe"
            className="mt-4 inline-block text-primary hover:underline text-sm"
          >
            Ir para Equipe →
          </a>
        </div>
      ) : (
        <AvailabilityManager
          barbers={barbers}
          barbershopId={shop.id}
          initialAvailability={availabilityByBarber}
        />
      )}
    </div>
  );
}
