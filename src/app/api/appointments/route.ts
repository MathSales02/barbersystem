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

  // Verificar se o horário ainda está disponível
  const { data: conflict } = await supabase
    .from("appointments")
    .select("id")
    .eq("barber_id", barber_id)
    .eq("start_time", start_time)
    .in("status", ["pendente", "confirmado"])
    .single();

  if (conflict) {
    return NextResponse.json({ error: "Horário já ocupado" }, { status: 409 });
  }

  const { data: appointment, error } = await supabase
    .from("appointments")
    .insert([{
      barbershop_id,
      barber_id: barber_id === "any" ? null : barber_id,
      client_id: user.id,
      service_id,
      start_time,
      end_time,
      status: "pendente",
    }])
    .select()
    .single();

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
