import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { computeSlots } from "@/lib/slots";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const { barber_id, barbershop_id, availability } = await req.json();

  // Verificar que a barbearia pertence ao usuário
  const { data: shop } = await supabase
    .from("barbershops")
    .select("id")
    .eq("id", barbershop_id)
    .eq("owner_id", user.id)
    .single();

  if (!shop) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

  // Upsert de cada dia
  const upsertData = availability.map((d: {
    day_of_week: number;
    start_time: string;
    end_time: string;
    is_active: boolean;
  }) => ({
    barber_id,
    barbershop_id,
    day_of_week: d.day_of_week,
    start_time: d.start_time,
    end_time: d.end_time,
    is_active: d.is_active,
  }));

  const { error } = await supabase
    .from("barber_availability")
    .upsert(upsertData, { onConflict: "barber_id,day_of_week" });

  if (error) {
    console.error("Availability error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const barberId = searchParams.get("barber_id");
  const barbershopId = searchParams.get("barbershop_id");
  const serviceId = searchParams.get("service_id");
  const date = searchParams.get("date"); // YYYY-MM-DD (fuso da barbearia)

  if (!barberId || !barbershopId || !serviceId || !date) {
    return NextResponse.json({ error: "Parâmetros inválidos" }, { status: 400 });
  }

  const supabase = await createClient();
  const result = await computeSlots(supabase, { barbershopId, serviceId, barberId, date });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ slots: result.slots.map((s) => s.start) });
}
