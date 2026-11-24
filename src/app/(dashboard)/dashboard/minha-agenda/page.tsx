import { redirect } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { createClient } from "@/utils/supabase/server";
import { SHOP_TIMEZONE } from "@/lib/timezone";

const STATUS_STYLES: Record<string, string> = {
  pendente: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  confirmado: "bg-green-500/10 text-green-500 border-green-500/20",
};

type AppointmentRow = {
  id: string;
  start_time: string;
  end_time: string;
  status: string;
  service: { name: string } | null;
  client: { full_name: string | null } | null;
};

export default async function MinhaAgendaPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: barber } = await supabase
    .from("barbers")
    .select("id")
    .eq("profile_id", user.id)
    .maybeSingle();

  if (!barber) redirect("/dashboard");

  const { data } = await supabase
    .from("appointments")
    .select("id, start_time, end_time, status, service:services(name), client:profiles!client_id(full_name)")
    .eq("barber_id", barber.id)
    .in("status", ["pendente", "confirmado"])
    .gte("end_time", new Date().toISOString())
    .order("start_time", { ascending: true })
    .limit(100);

  const appointments = (data ?? []) as unknown as AppointmentRow[];

  // Agrupar por dia (no fuso da barbearia)
  const byDay = new Map<string, AppointmentRow[]>();
  for (const a of appointments) {
    const day = new Date(a.start_time).toLocaleDateString("pt-BR", {
      timeZone: SHOP_TIMEZONE,
      weekday: "long",
      day: "2-digit",
      month: "long",
    });
    byDay.set(day, [...(byDay.get(day) ?? []), a]);
  }

  const fmtTime = (iso: string) =>
    new Date(iso).toLocaleTimeString("pt-BR", { timeZone: SHOP_TIMEZONE, hour: "2-digit", minute: "2-digit" });

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold font-heading">Minha Agenda</h1>
        <p className="text-muted-foreground mt-2">Seus próximos atendimentos.</p>
      </div>

      {appointments.length === 0 ? (
        <div className="p-8 text-center border border-dashed border-white/10 rounded-xl bg-white/5 text-muted-foreground">
          <Calendar className="w-8 h-8 mx-auto mb-3 opacity-50" />
          Nenhum agendamento futuro.
        </div>
      ) : (
        [...byDay.entries()].map(([day, items]) => (
          <div key={day} className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{day}</h2>
            {items.map((a) => (
              <Card key={a.id} className="p-4 bg-black/40 border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex items-center gap-1.5 text-primary font-bold shrink-0">
                    <Clock className="w-4 h-4" />
                    {fmtTime(a.start_time)}–{fmtTime(a.end_time)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium truncate">{a.client?.full_name || "Cliente"}</p>
                    <p className="text-sm text-muted-foreground truncate">{a.service?.name}</p>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full border capitalize ${STATUS_STYLES[a.status] ?? ""}`}>
                  {a.status}
                </span>
              </Card>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
