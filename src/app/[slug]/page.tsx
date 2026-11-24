import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import { MapPin, Scissors } from "lucide-react";
import { BookingFlow } from "@/components/booking-flow";

export default async function PublicBookingPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const supabase = await createClient();

  const { data: shop } = await supabase
    .from("barbershops")
    .select("id, name, address, slug")
    .eq("slug", params.slug)
    .single();

  if (!shop) return notFound();

  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("barbershop_id", shop.id);

  const { data: barbers } = await supabase
    .from("barbers")
    .select("id, name, specialty")
    .eq("barbershop_id", shop.id)
    .eq("is_active", true);

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pb-32">
      {/* Background decorativo */}
      <div className="absolute top-0 w-full h-[350px] bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto pt-14 px-4 sm:px-6">
        {/* Header da Barbearia */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-24 h-24 rounded-2xl bg-black border border-white/10 shadow-2xl flex items-center justify-center mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
            <Scissors className="w-10 h-10 text-primary relative z-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-3">{shop.name}</h1>
          {shop.address && (
            <p className="text-muted-foreground flex items-center gap-2 justify-center">
              <MapPin className="w-4 h-4 text-primary" /> {shop.address}
            </p>
          )}
        </div>

        {/* Fluxo de Agendamento Interativo */}
        <BookingFlow
          services={services || []}
          barbers={barbers || []}
          barbershopId={shop.id}
          slug={params.slug}
        />
      </div>
    </main>
  );
}
