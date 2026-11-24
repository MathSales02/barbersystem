/**
 * Fuso horário das barbearias. Hoje todas são tratadas como horário de
 * Brasília (sem horário de verão desde 2019, UTC-3).
 * Se houver barbearias em outros fusos, mover para uma coluna em barbershops.
 */
export const SHOP_TIMEZONE = "America/Sao_Paulo";
export const SHOP_UTC_OFFSET = "-03:00";

/** "2026-11-24" + 570 (minutos desde 00:00) -> instante no fuso da barbearia */
export function shopDateTime(date: string, minutes: number): Date {
  const h = String(Math.floor(minutes / 60)).padStart(2, "0");
  const m = String(minutes % 60).padStart(2, "0");
  return new Date(`${date}T${h}:${m}:00${SHOP_UTC_OFFSET}`);
}

/** "09:30" ou "09:30:00" -> 570 */
export function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + (m || 0);
}

/** Dia da semana (0=Dom) de uma data "YYYY-MM-DD" */
export function dayOfWeek(date: string): number {
  return new Date(`${date}T12:00:00${SHOP_UTC_OFFSET}`).getUTCDay();
}

/** Data "YYYY-MM-DD" de um instante, no fuso da barbearia */
export function shopDateString(d: Date): string {
  return d.toLocaleDateString("en-CA", { timeZone: SHOP_TIMEZONE });
}

/** Minutos desde 00:00 de um instante, no fuso da barbearia */
export function shopMinutesOfDay(d: Date): number {
  const [h, m] = d
    .toLocaleTimeString("en-GB", { timeZone: SHOP_TIMEZONE, hour: "2-digit", minute: "2-digit", hour12: false })
    .split(":")
    .map(Number);
  return (h % 24) * 60 + m;
}
