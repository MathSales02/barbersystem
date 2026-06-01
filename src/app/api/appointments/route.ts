import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { barbershop_id, barber_id, service_id, start_time, end_time } = await req.json();

  if (!barbershop_id || !service_id || !start_time || !end_time) {
    return NextResponse.json({ error: "Dados incompletos" }, { status: 400 });
  }

  let chosenBarberId = barber_id;

  if (barber_id === "any") {
    // Buscar o dia da semana (0 = Domingo, 1 = Segunda, ..., 6 = Sábado)
    const dayOfWeek = new Date(start_time).getDay();

    // 1. Buscar os barbeiros ativos da barbearia que trabalham nesse dia
    const { data: workingBarbers } = await supabase
      .from("barber_availability")
      .select("barber_id")
      .eq("barbershop_id", barbershop_id)
      .eq("day_of_week", dayOfWeek)
      .eq("is_active", true);

    if (!workingBarbers || workingBarbers.length === 0) {
      return NextResponse.json({ error: "Sem barbeiros disponíveis para este horário" }, { status: 409 });
    }

    // 2. Encontrar o primeiro barbeiro sem agendamento conflitante
    let found = false;
    for (const wb of workingBarbers) {
      const { data: conflict } = await supabase
        .from("appointments")
        .select("id")
        .eq("barber_id", wb.barber_id)
        .eq("start_time", start_time)
        .in("status", ["pendente", "confirmado"])
        .maybeSingle();

      if (!conflict) {
        chosenBarberId = wb.barber_id;
        found = true;
        break;
      }
    }

    if (!found) {
      return NextResponse.json({ error: "Todos os profissionais estão ocupados neste horário" }, { status: 409 });
    }
  } else {
    // Verificar se o barbeiro específico tem conflito no horário
    const { data: conflict } = await supabase
      .from("appointments")
      .select("id")
      .eq("barber_id", barber_id)
      .eq("start_time", start_time)
      .in("status", ["pendente", "confirmado"])
      .maybeSingle();

    if (conflict) {
      return NextResponse.json({ error: "Horário já ocupado" }, { status: 409 });
    }
  }

  const { data: appointment, error } = await supabase
    .from("appointments")
    .insert([{
      barbershop_id,
      barber_id: chosenBarberId,
      client_id: user.id,
      service_id,
      start_time,
      end_time,
      status: "pendente",
    }])
    .select()
    .maybeSingle();

  if (error) {
    console.error("Appointment error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, appointment });
}

export async function GET(req: Request) {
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
