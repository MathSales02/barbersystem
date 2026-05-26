import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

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
  const barber_id = searchParams.get("barber_id");
  const date = searchParams.get("date"); // YYYY-MM-DD

  if (!barber_id || !date) {
    return NextResponse.json({ error: "Parâmetros inválidos" }, { status: 400 });
  }

  const supabase = await createClient();
  const dayOfWeek = new Date(date + "T12:00:00").getDay();

  // Buscar disponibilidade do barbeiro naquele dia
  const { data: avail } = await supabase
    .from("barber_availability")
    .select("start_time, end_time")
    .eq("barber_id", barber_id)
    .eq("day_of_week", dayOfWeek)
    .eq("is_active", true)
    .single();

  if (!avail) return NextResponse.json({ slots: [] });

  // Buscar agendamentos existentes naquele dia
  const startOfDay = `${date}T00:00:00.000Z`;
  const endOfDay = `${date}T23:59:59.999Z`;

  const { data: appointments } = await supabase
    .from("appointments")
    .select("start_time, end_time")
    .eq("barber_id", barber_id)
    .gte("start_time", startOfDay)
    .lte("start_time", endOfDay)
    .in("status", ["pendente", "confirmado"]);

  // Gerar slots de 60 minutos dentro do horário
  const slots: string[] = [];
  const [startH] = avail.start_time.split(":").map(Number);
  const [endH] = avail.end_time.split(":").map(Number);

  for (let h = startH; h < endH; h++) {
    const slotTime = `${date}T${String(h).padStart(2, "0")}:00:00`;
    const slotEnd = `${date}T${String(h + 1).padStart(2, "0")}:00:00`;

    const isBusy = appointments?.some(a => {
      const aStart = new Date(a.start_time).getHours();
      return aStart === h;
    });

    if (!isBusy) {
      slots.push(slotTime);
    }
  }

  return NextResponse.json({ slots });
}
