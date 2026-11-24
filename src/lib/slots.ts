import type { createClient } from "@/utils/supabase/server";
import { dayOfWeek, shopDateTime, timeToMinutes } from "@/lib/timezone";

type SupabaseServer = Awaited<ReturnType<typeof createClient>>;

/** Intervalo entre horários oferecidos (ex: 09:00, 09:30, 10:00...) */
export const SLOT_STEP_MINUTES = 30;

export type Slot = {
  /** Início em ISO (UTC) */
  start: string;
  /** Barbeiros livres nesse horário */
  barberIds: string[];
};

export type SlotsResult =
  | { ok: true; slots: Slot[]; durationMinutes: number }
  | { ok: false; status: number; error: string };

/**
 * Calcula os horários livres de um dia para um serviço, considerando:
 * - duração do serviço (não só blocos fixos de 1h)
 * - expediente de cada barbeiro (fuso da barbearia)
 * - agendamentos existentes que se SOBREPÕEM ao horário (não só os que começam no mesmo minuto)
 * - horários que já passaram
 */
export async function computeSlots(
  supabase: SupabaseServer,
  params: { barbershopId: string; serviceId: string; barberId: string; date: string }
): Promise<SlotsResult> {
  const { barbershopId, serviceId, barberId, date } = params;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { ok: false, status: 400, error: "Data inválida" };
  }

  const { data: service } = await supabase
    .from("services")
    .select("duration_minutes")
    .eq("id", serviceId)
    .eq("barbershop_id", barbershopId)
    .maybeSingle();

  if (!service) return { ok: false, status: 404, error: "Serviço não encontrado" };
  const duration = Number(service.duration_minutes) || 30;

  // Barbeiros candidatos: ativos, da barbearia e que fazem o serviço
  let barbersQuery = supabase
    .from("barbers")
    .select("id, barber_services(service_id)")
    .eq("barbershop_id", barbershopId)
    .eq("is_active", true);
  if (barberId !== "any") barbersQuery = barbersQuery.eq("id", barberId);

  const { data: barbers } = await barbersQuery;
  const candidateIds = (barbers ?? [])
    .filter((b) => {
      const links = (b.barber_services ?? []) as { service_id: string }[];
      // Barbeiro sem serviços vinculados = faz todos (cadastros antigos)
      return links.length === 0 || links.some((l) => l.service_id === serviceId);
    })
    .map((b) => b.id as string);

  if (candidateIds.length === 0) return { ok: true, slots: [], durationMinutes: duration };

  const { data: availability } = await supabase
    .from("barber_availability")
    .select("barber_id, start_time, end_time")
    .in("barber_id", candidateIds)
    .eq("day_of_week", dayOfWeek(date))
    .eq("is_active", true);

  if (!availability || availability.length === 0) {
    return { ok: true, slots: [], durationMinutes: duration };
  }

  const dayStart = shopDateTime(date, 0);
  const dayEnd = shopDateTime(date, 24 * 60);

  const { data: busy, error: busyError } = await supabase.rpc("get_busy_intervals", {
    p_barber_ids: candidateIds,
    p_from: dayStart.toISOString(),
    p_to: dayEnd.toISOString(),
  });
  if (busyError) {
    console.error("get_busy_intervals:", busyError.message);
    return { ok: false, status: 500, error: "Erro ao consultar horários" };
  }

  const busyByBarber = new Map<string, { start: number; end: number }[]>();
  for (const b of (busy ?? []) as { barber_id: string; start_time: string; end_time: string }[]) {
    const list = busyByBarber.get(b.barber_id) ?? [];
    list.push({ start: new Date(b.start_time).getTime(), end: new Date(b.end_time).getTime() });
    busyByBarber.set(b.barber_id, list);
  }

  const now = Date.now();
  const slotMap = new Map<number, string[]>();

  for (const avail of availability) {
    const open = timeToMinutes(avail.start_time);
    const close = timeToMinutes(avail.end_time);
    const busyList = busyByBarber.get(avail.barber_id) ?? [];

    for (let m = open; m + duration <= close; m += SLOT_STEP_MINUTES) {
      const start = shopDateTime(date, m).getTime();
      const end = start + duration * 60_000;
      if (start <= now) continue;
      if (busyList.some((b) => b.start < end && b.end > start)) continue;

      const ids = slotMap.get(start) ?? [];
      ids.push(avail.barber_id);
      slotMap.set(start, ids);
    }
  }

  const slots = [...slotMap.entries()]
    .sort(([a], [b]) => a - b)
    .map(([start, ids]) => ({ start: new Date(start).toISOString(), barberIds: ids }));

  return { ok: true, slots, durationMinutes: duration };
}
