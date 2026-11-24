import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { computeSlots } from "@/lib/slots";
import { shopDateString } from "@/lib/timezone";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { barbershop_id, barber_id, service_id, start_time } = await req.json();

  if (!barbershop_id || !barber_id || !service_id || !start_time) {
    return NextResponse.json({ error: "Dados incompletos" }, { status: 400 });
  }

  const start = new Date(start_time);
  if (Number.isNaN(start.getTime())) {
    return NextResponse.json({ error: "Horário inválido" }, { status: 400 });
  }

  // Revalida o horário no servidor (duração, expediente, conflitos) em vez de confiar no navegador
  const result = await computeSlots(supabase, {
    barbershopId: barbershop_id,
    serviceId: service_id,
    barberId: barber_id,
    date: shopDateString(start),
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const slot = result.slots.find((s) => new Date(s.start).getTime() === start.getTime());
  if (!slot) {
    return NextResponse.json({ error: "Este horário não está mais disponível" }, { status: 409 });
  }

  const chosenBarberId = barber_id === "any" ? slot.barberIds[0] : barber_id;
  const end = new Date(start.getTime() + result.durationMinutes * 60_000);

  const { data: appointment, error } = await supabase
    .from("appointments")
    .insert([{
      barbershop_id,
      barber_id: chosenBarberId,
      client_id: user.id,
      service_id,
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      status: "pendente",
    }])
    .select()
    .maybeSingle();

  if (error) {
    // 23P01 = violação da restrição de sobreposição (alguém reservou ao mesmo tempo)
    if (error.code === "23P01") {
      return NextResponse.json({ error: "Este horário acabou de ser reservado. Escolha outro." }, { status: 409 });
    }
    console.error("Appointment error:", error);
    return NextResponse.json({ error: "Não foi possível criar o agendamento" }, { status: 500 });
  }

  return NextResponse.json({ success: true, appointment });
}

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const { data: appointments, error } = await supabase
    .from("appointments")
    .select(`
      *,
      service:services(name, price),
      barber:barbers(name)
    `)
    .eq("client_id", user.id)
    .order("start_time", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ appointments });
}
